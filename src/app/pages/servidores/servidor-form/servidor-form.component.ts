import { Component, Inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatIconModule } from '@angular/material/icon';

import { Servidor, ServidorRequest } from '../../../models/servidor.model';
import { Secretaria } from '../../../models/secretaria.model';
import { ServidorService } from '../../../services/servidor.service';
import { CustomValidators } from '../../../shared/validators/custom-validators';

@Component({
  selector: 'app-servidor-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatSnackBarModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    MatIconModule
  ],
  templateUrl: './servidor-form.component.html',
  styleUrls: ['./servidor-form.component.scss']
})
export class ServidorFormComponent implements OnInit {
  servidorForm: FormGroup;
  isEdit = false;
  loading = false;
  secretarias: Secretaria[] = [];

  constructor(
    private fb: FormBuilder,
    private servidorService: ServidorService,
    private dialogRef: MatDialogRef<ServidorFormComponent>,
    private snackBar: MatSnackBar,
    @Inject(MAT_DIALOG_DATA) public data: { servidor?: Servidor; secretarias: Secretaria[] }
  ) {
    this.isEdit = !!data?.servidor;
    this.secretarias = data?.secretarias || [];
    this.servidorForm = this.createForm();
  }

  ngOnInit(): void {
    if (this.isEdit && this.data?.servidor) {
      let dataNascimento: Date | string = this.data.servidor.dataNascimento;
      if (dataNascimento && typeof dataNascimento === 'string') {
        if (dataNascimento.includes('-')) {
          dataNascimento = new Date(dataNascimento);
        }
      }

      this.servidorForm.patchValue({
        nome: this.data.servidor.nome,
        email: this.data.servidor.email,
        dataNascimento: dataNascimento,
        secretariaId: this.data.servidor.secretaria?.id || this.data.servidor.secretariaId
      });
    }
  }

  private createForm(): FormGroup {
    return this.fb.group({
      nome: ['', [Validators.required, CustomValidators.nomeValidator]],
      email: ['', [Validators.required, Validators.email, CustomValidators.emailValidator]],
      dataNascimento: ['', [Validators.required, CustomValidators.idadeValidator(18, 75)]],
      secretariaId: ['', [Validators.required]]
    });
  }

  onSubmit(): void {
    if (this.servidorForm.valid) {
      this.loading = true;
      const formData = this.servidorForm.value as ServidorRequest;
      
      if (formData.dataNascimento) {
        const date = new Date(formData.dataNascimento);
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        formData.dataNascimento = `${year}-${month}-${day}`;
      }

      const operation = this.isEdit
        ? this.servidorService.atualizar(this.data!.servidor!.id!, formData)
        : this.servidorService.criar(formData);

      operation.subscribe({
        next: (servidor) => {
          this.snackBar.open(
            `Servidor ${this.isEdit ? 'atualizado' : 'criado'} com sucesso!`,
            'Fechar',
            { duration: 3000 }
          );
          this.dialogRef.close(servidor);
        },
        error: (error) => {
          console.error('Erro ao salvar servidor:', error);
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
    Object.keys(this.servidorForm.controls).forEach(key => {
      const control = this.servidorForm.get(key);
      control?.markAsTouched();
    });
  }

  getErrorMessage(fieldName: string): string {
    const control = this.servidorForm.get(fieldName);
    if (control?.hasError('required')) {
      return `${fieldName} é obrigatório`;
    }
    if (control?.hasError('email')) {
      return 'Email inválido';
    }
    if (control?.hasError('invalidEmail')) {
      return 'Email deve ter um formato válido';
    }
    if (control?.hasError('invalidNome')) {
      return 'Nome deve conter apenas letras e espaços (2-100 caracteres)';
    }
    if (control?.hasError('idadeInvalida')) {
      const error = control.getError('idadeInvalida');
      return `Idade deve estar entre ${error.min} e ${error.max} anos`;
    }
    return '';
  }
}
