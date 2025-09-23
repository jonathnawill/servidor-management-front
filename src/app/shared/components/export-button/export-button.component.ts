import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatDividerModule } from '@angular/material/divider';
import * as XLSX from 'xlsx';

export interface ExportData {
  headers: string[];
  rows: any[][];
  filename: string;
}

@Component({
  selector: 'app-export-button',
  standalone: true,
  imports: [
    CommonModule,
    MatButtonModule,
    MatIconModule,
    MatMenuModule,
    MatTooltipModule,
    MatDividerModule
  ],
  templateUrl: './export-button.component.html',
  styleUrls: ['./export-button.component.css']
})
export class ExportButtonComponent {
  @Input() exportData: ExportData | null = null;
  @Input() isExporting = false;
  @Output() export = new EventEmitter<'csv' | 'xlsx'>();

  exportToCSV() {
    if (!this.exportData) return;
    
    const csvContent = this.generateCSV(this.exportData);
    this.downloadFile(csvContent, `${this.exportData.filename}.csv`, 'text/csv');
    this.export.emit('csv');
  }

  exportToXLS() {
    if (!this.exportData) return;
    
    const worksheet = XLSX.utils.aoa_to_sheet([
      this.exportData.headers,
      ...this.exportData.rows
    ]);
    
    const colWidths = this.exportData.headers.map(() => ({ wch: 20 }));
    worksheet['!cols'] = colWidths;
    
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Dados');
    
    XLSX.writeFile(workbook, `${this.exportData.filename}.xlsx`);
    this.export.emit('xlsx');
  }

  private generateCSV(data: ExportData): string {
    const { headers, rows } = data;
    
    
    const csvHeaders = headers.map(header => `"${header}"`).join(',');
    
    
    const csvRows = rows.map(row => 
      row.map(cell => `"${cell || ''}"`).join(',')
    );
    
    return [csvHeaders, ...csvRows].join('\n');
  }

  private downloadFile(content: string, filename: string, mimeType: string) {
    const blob = new Blob([content], { type: mimeType });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    window.URL.revokeObjectURL(url);
  }
}
