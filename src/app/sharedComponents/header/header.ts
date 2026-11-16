import { Component, HostListener, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  // État d'ouverture du menu mobile
  isMenuOpen = signal(false);

  // Indique si la page est scrollée (pour changer l'apparence de la navbar)
  isScrolled = signal(false);

  // Liste des liens de navigation
  navLinks = [
    { label: 'Accueil', path: '/' },
    { label: 'Fonctionnalités', path: '/features' },
    { label: 'Tarifs', path: '/pricing' },
    { label: 'Contact', path: '/contact' },
  ];

  // Bascule l'ouverture/fermeture du menu mobile
  toggleMenu(): void {
    this.isMenuOpen.update((open) => !open);
  }

  // Ferme le menu (utile après un clic sur un lien)
  closeMenu(): void {
    this.isMenuOpen.set(false);
  }

  // Détecte le scroll pour ajouter une ombre / un fond plus opaque
  @HostListener('window:scroll', [])
  onWindowScroll(): void {
    this.isScrolled.set(window.scrollY > 20);
  }
}
