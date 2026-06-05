import { Component } from '@angular/core';

@Component({
  selector: 'app-users',
  standalone: true,
  template: `
    <div class="users">
      <h2>Usuarios</h2>
      <p>Micro-frontend de Usuarios cargado via Native Federation v4.</p>
    </div>
  `,
  styles: [
    `
      .users {
        padding: 1.5rem;
      }
      h2 {
        color: #388e3c;
      }
    `,
  ],
})
export class UsersComponent {}
