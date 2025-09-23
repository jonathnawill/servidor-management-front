import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule
  ],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
  totalSecretarias = 0;
  totalServidores = 0;
  servidoresAtivos = 0;

  constructor(private router: Router) {}

  ngOnInit() {
    this.loadStats();
  }

  loadStats() {
    this.totalSecretarias = 4;
    this.totalServidores = 0;
    this.servidoresAtivos = 0;
  }

  navigateToSecretarias() {
    this.router.navigate(['/secretarias']);
  }

  navigateToServidores() {
    this.router.navigate(['/servidores']);
  }
}
