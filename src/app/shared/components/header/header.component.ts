import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    CommonModule,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {
  user = {
    name: 'Administrador'
  };

  breadcrumb: string[] = [];

  constructor(private router: Router) {}

  ngOnInit() {
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: NavigationEnd) => {
        this.updateBreadcrumb(event.url);
      });
  }

  private updateBreadcrumb(url: string) {
    const segments = url.split('/').filter(segment => segment);
    this.breadcrumb = ['Home'];
    
    if (segments.includes('servidores')) {
      this.breadcrumb.push('Servidores');
    } else if (segments.includes('secretarias')) {
      this.breadcrumb.push('Secretarias');
    }
  }

  navigateToHome() {
    this.router.navigate(['/home']);
  }

  toggleSidebar() {
    window.dispatchEvent(new CustomEvent('toggleSidebar'));
  }
}
