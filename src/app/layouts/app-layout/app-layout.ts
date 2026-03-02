import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './app-layout.html',
  styleUrls: ['./app-layout.scss'],
})
export class AppLayout {
  readonly currentYear = new Date().getFullYear();

  // TODO: injecter depuis AuthService
  readonly customerName = 'Jean Dupont';
  cartCount = 0; // TODO: s'abonner à CartService.count$
}
