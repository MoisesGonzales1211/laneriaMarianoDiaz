import { Component } from '@angular/core';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {
  logoText = 'La Neria';
  menu = [
    { label: 'Inicio', path: '/' },
    { label: 'Productos', path: '/productos' },
    { label: 'Catálogo', path: '/catalogo' },
    { label: 'Contacto', path: '/comunicacion' }
  ];

  // estado de la búsqueda
  searchQuery = '';

  onSearch() {
    // por ahora solo imprime en consola; reemplaza por navegación o API
    console.log('Buscar:', this.searchQuery);
    // ejemplo: navegar a /buscar?q=...
  }

  onLogin() {
    // acción de ejemplo: redirigir a la página de login
    // puedes reemplazar con lógica real de autenticación
    window.location.href = '/auth/login';
  }
}
