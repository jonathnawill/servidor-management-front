import { Component, Inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatIconModule } from '@angular/material/icon';

import { Secretaria, SecretariaRequest } from '../../../models/secretaria.model';
import { SecretariaService } from '../../../services/secretaria.service';
import { CustomValidators } from '../../../shared/validators/custom-validators';

@Component({
  selector: 'app-secretaria-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatSnackBarModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    MatIconModule
  ],
  templateUrl: './secretaria-form.component.html',
  styleUrls: ['./secretaria-form.component.scss']
})
export class SecretariaFormComponent implements OnInit {
  secretariaForm: FormGroup;
  isEdit = false;
  loading = false;

  constructor(
    private fb: FormBuilder,
    private secretariaService: SecretariaService,
    private dialogRef: MatDialogRef<SecretariaFormComponent>,
    private snackBar: MatSnackBar,
    @Inject(MAT_DIALOG_DATA) public data: Secretaria
  ) {
    this.isEdit = !!data;
    this.secretariaForm = this.createForm();
  }

  ngOnInit(): void {
    if (this.isEdit && this.data) {
      this.secretariaForm.patchValue(this.data);
    }
  }

  private createForm(): FormGroup {
    return this.fb.group({
      nome: ['', [Validators.required, CustomValidators.nomeValidator]],
      sigla: ['', [Validators.required, CustomValidators.siglaValidator]]
    });
  }

  onSubmit(): void {
    if (this.secretariaForm.valid) {
      this.loading = true;
      const formData = this.secretariaForm.value as SecretariaRequest;

      const operation = this.isEdit
        ? this.secretariaService.atualizar(this.data.id!, formData)
        : this.secretariaService.criar(formData);

      operation.subscribe({
        next: (secretaria) => {
          this.snackBar.open(
            `Secretaria ${this.isEdit ? 'atualizada' : 'criada'} com sucesso!`,
            'Fechar',
            { duration: 3000 }
          );
          this.dialogRef.close(secretaria);
        },
        error: (error) => {
          console.error('Erro ao salvar secretaria:', error);
          this.loading = false;
        }
      });
    } else {
      this.markFormGroupTouched();
    }
  }

  onCancel(): void {
    this.dialogRef.close();
  }

  private markFormGroupTouched(): void {
    Object.keys(this.secretariaForm.controls).forEach(key => {
      const control = this.secretariaForm.get(key);
      control?.markAsTouched();
    });
  }

  getErrorMessage(fieldName: string): string {
    const control = this.secretariaForm.get(fieldName);
    if (control?.hasError('required')) {
      return `${fieldName} é obrigatório`;
    }
    if (control?.hasError('invalidNome')) {
      return 'Nome deve conter apenas letras e espaços (2-100 caracteres)';
    }
    if (control?.hasError('invalidSigla')) {
      return 'Sigla deve conter apenas letras maiúsculas (2-10 caracteres)';
    }
    return '';
  }
}
