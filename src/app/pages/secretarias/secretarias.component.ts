import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatCardModule } from '@angular/material/card';
import { ExportButtonComponent, ExportData } from '../../shared/components/export-button/export-button.component';

import { Secretaria } from '../../models/secretaria.model';
import { SecretariaService } from '../../services/secretaria.service';
import { SecretariaFormComponent } from './secretaria-form/secretaria-form.component';

@Component({
  selector: 'app-secretarias',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatDialogModule,
    MatProgressSpinnerModule,
    MatSnackBarModule,
    MatTooltipModule,
    MatCardModule,
    ExportButtonComponent
  ],
  templateUrl: './secretarias.component.html',
  styleUrls: ['./secretarias.component.scss']
})
export class SecretariasComponent implements OnInit {
  secretarias: Secretaria[] = [];
  displayedColumns: string[] = ['nome', 'sigla', 'status', 'actions'];
  loading = false;
  isExporting = false;
  selectedStatus: string = '';
  searchTerm: string = '';
  exportData: ExportData | null = null;

  constructor(
    private secretariaService: SecretariaService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) { }

  ngOnInit(): void {
    this.loadSecretarias();
  }

  loadSecretarias(): void {
    this.loading = true;
    this.secretariaService.listar().subscribe({
      next: (data: Secretaria[]) => {
        this.secretarias = data;
        this.prepareExportData();
        this.loading = false;
      },
      error: (err: any) => {
        this.loading = false;
        this.snackBar.open('Erro ao carregar secretarias.', 'Fechar', { duration: 3000, panelClass: ['error-snackbar'] });
      }
    });
  }

  openForm(secretaria?: Secretaria): void {
    const dialogRef = this.dialog.open(SecretariaFormComponent, {
      width: '500px',
      data: secretaria
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.loadSecretarias();
      }
    });
  }

  editSecretaria(secretaria: Secretaria): void {
    this.openForm(secretaria);
  }

  deleteSecretaria(secretaria: Secretaria): void {
    if (confirm(`Tem certeza que deseja excluir a secretaria "${secretaria.nome}"?`)) {
      this.secretariaService.excluir(secretaria.id!).subscribe({
        next: () => {
          this.snackBar.open('Secretaria excluída com sucesso!', 'Fechar', {
            duration: 3000
          });
          this.loadSecretarias();
        },
        error: (error) => {
        }
      });
    }
  }

  onExportRequested(format: string): void {
    this.isExporting = true;
    
    
    setTimeout(() => {
      this.isExporting = false;
      
      this.snackBar.open(`Dados exportados para ${format.toUpperCase()} com sucesso!`, 'Fechar', {
        duration: 3000
      });
    }, 500);
  }

  formatDate(dateString: string): string {
    if (!dateString) return '';
    
    
    if (dateString.includes('-')) {
      const parts = dateString.split('-');
      const year = parseInt(parts[0], 10);
      const month = parseInt(parts[1], 10) - 1; 
      const day = parseInt(parts[2], 10);
      
      const date = new Date(year, month, day);
      return date.toLocaleDateString('pt-BR');
    }
    
    
    return new Date(dateString).toLocaleDateString('pt-BR');
  }

  private prepareExportData(): void {
    this.exportData = {
      headers: ['Nome', 'Sigla', 'Status', 'Data Cadastro'],
      rows: this.secretarias.map(secretaria => [
        secretaria.nome,
        secretaria.sigla,
        secretaria.ativo ? 'Ativa' : 'Inativa',
        this.formatDate(secretaria.cadastro)
      ]),
      filename: `secretarias_${new Date().toISOString().split('T')[0]}`
    };
  }

  
  onSearch(): void {
    this.loadSecretarias();
  }

  filterByStatus(): void {
    this.loadSecretarias();
  }

  clearFilters(): void {
    this.searchTerm = '';
    this.selectedStatus = '';
    this.loadSecretarias();
  }

  getActiveSecretarias(): number {
    return this.secretarias.filter(s => s.ativo).length;
  }

  getInactiveSecretarias(): number {
    return this.secretarias.filter(s => !s.ativo).length;
  }

  getStatusClass(ativo: boolean): string {
    return ativo ? 'active' : 'inactive';
  }

  trackBySecretaria(index: number, secretaria: Secretaria): any {
    return secretaria.id;
  }

  onExport(format: 'csv' | 'xlsx'): void {
    this.isExporting = true;
    
    setTimeout(() => {
      this.isExporting = false;
      this.snackBar.open(`Dados exportados em ${format.toUpperCase()} com sucesso!`, 'Fechar', { 
        duration: 3000,
        panelClass: ['success-snackbar']
      });
    }, 1000);
  }
}
