import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  template: `
    <div class="dashboard">
      <h2>Dashboard</h2>
      <p>Micro-frontend de Dashboard cargado via Native Federation v4.</p>
    </div>
  `,
  styles: [
    `
      .dashboard {
        padding: 1.5rem;
      }
      h2 {
        color: #1976d2;
      }
    `,
  ],
})
export class DashboardComponent {}
