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
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { ExportButtonComponent, ExportData } from '../../shared/components/export-button/export-button.component';

import { Servidor } from '../../models/servidor.model';
import { Secretaria } from '../../models/secretaria.model';
import { ServidorService } from '../../services/servidor.service';
import { SecretariaService } from '../../services/secretaria.service';
import { ServidorFormComponent } from './servidor-form/servidor-form.component';

@Component({
  selector: 'app-servidores',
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
    MatFormFieldModule,
    MatSelectModule,
    ExportButtonComponent
  ],
  templateUrl: './servidores.component.html',
  styleUrls: ['./servidores.component.scss']
})
export class ServidoresComponent implements OnInit {
  servidores: Servidor[] = [];
  secretarias: Secretaria[] = [];
  displayedColumns: string[] = ['nome', 'email', 'dataNascimento', 'secretaria', 'status', 'actions'];
  loading = false;
  isExporting = false;
  selectedSecretaria: number | null = null;
  selectedStatus: string = '';
  searchTerm: string = '';
  exportData: ExportData | null = null;

  constructor(
    private servidorService: ServidorService,
    private secretariaService: SecretariaService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) { }

  ngOnInit(): void {
    this.loadSecretarias();
    this.loadServidores();
  }

  loadSecretarias(): void {
    this.secretariaService.listar().subscribe({
      next: (secretarias) => {
        this.secretarias = secretarias;
      },
      error: (error) => {
      }
    });
  }

  loadServidores(): void {
    this.loading = true;
    this.servidorService.listar().subscribe({
      next: (data: Servidor[]) => {
        this.servidores = data;
        this.prepareExportData();
        this.loading = false;
      },
      error: (err: any) => {
        this.loading = false;
        this.snackBar.open('Erro ao carregar servidores.', 'Fechar', { duration: 3000, panelClass: ['error-snackbar'] });
      }
    });
  }

  openForm(servidor?: Servidor): void {
    const dialogRef = this.dialog.open(ServidorFormComponent, {
      width: '600px',
      data: { servidor, secretarias: this.secretarias }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.loadServidores();
      }
    });
  }

  editServidor(servidor: Servidor): void {
    this.openForm(servidor);
  }

  deleteServidor(servidor: Servidor): void {
    if (confirm(`Tem certeza que deseja excluir o servidor "${servidor.nome}"?`)) {
      this.servidorService.excluir(servidor.id!).subscribe({
        next: () => {
          this.snackBar.open('Servidor excluído com sucesso!', 'Fechar', {
            duration: 3000
          });
          this.loadServidores();
        },
        error: (error) => {
        }
      });
    }
  }

  filterBySecretaria(): void {
    if (this.selectedSecretaria) {
      this.servidores = this.servidores.filter(s => (s.secretaria?.id || s.secretariaId) === this.selectedSecretaria);
    } else {
      this.loadServidores();
    }
  }

  clearFilter(): void {
    this.selectedSecretaria = null;
    this.loadServidores();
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

  calculateAge(dateString: string): number {
    if (!dateString) return 0;
    
    const today = new Date();
    let birthDate: Date;
    
    if (dateString.includes('-')) {
      const parts = dateString.split('-');
      const year = parseInt(parts[0], 10);
      const month = parseInt(parts[1], 10) - 1;
      const day = parseInt(parts[2], 10);
      birthDate = new Date(year, month, day);
    } else {
      birthDate = new Date(dateString);
    }
    
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    
    return age;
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

  private prepareExportData(): void {
    this.exportData = {
      headers: ['Nome', 'Email', 'Data Nascimento', 'Idade', 'Secretaria', 'Status', 'Data Cadastro'],
      rows: this.servidores.map(servidor => [
        servidor.nome,
        servidor.email,
        this.formatDate(servidor.dataNascimento),
        this.calculateAge(servidor.dataNascimento).toString(),
        servidor.secretaria?.nome || servidor.secretariaNome,
        servidor.ativo ? 'Ativo' : 'Inativo',
        this.formatDate(servidor.cadastro)
      ]),
      filename: `servidores_${new Date().toISOString().split('T')[0]}`
    };
  }

  onSearch(): void {
    this.loadServidores();
  }

  filterByStatus(): void {
    this.loadServidores();
  }

  clearFilters(): void {
    this.searchTerm = '';
    this.selectedSecretaria = null;
    this.selectedStatus = '';
    this.loadServidores();
  }

  getActiveServidores(): number {
    return this.servidores.filter(s => s.ativo).length;
  }

  getInactiveServidores(): number {
    return this.servidores.filter(s => !s.ativo).length;
  }

  getStatusClass(ativo: boolean): string {
    return ativo ? 'active' : 'inactive';
  }

  trackByServidor(index: number, servidor: Servidor): any {
    return servidor.id;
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
