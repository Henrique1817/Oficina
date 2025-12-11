import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.scss'],
})
export class NavbarComponent implements OnInit {
  isDark = false;

  ngOnInit(): void {
    const saved = (localStorage.getItem('theme') || '').toLowerCase();
    const prefersDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches;
    this.setDark(saved ? saved === 'dark' : !!prefersDark);
  }

  toggleTheme(): void {
    this.setDark(!this.isDark);
  }

  private setDark(on: boolean): void {
    this.isDark = on;
    document.body.classList.toggle('dark', on);
    localStorage.setItem('theme', on ? 'dark' : 'light');
  }
}
