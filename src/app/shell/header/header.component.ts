import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { ToolbarModule } from 'primeng/toolbar';
import { ButtonModule } from 'primeng/button';
import { MenuModule } from 'primeng/menu';
import { MenuItem } from 'primeng/api';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, TranslateModule, ToolbarModule, ButtonModule, MenuModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent implements OnInit {
  languageMenuItems: MenuItem[] = [];
  currentLanguage: string = 'en';

  constructor(private translate: TranslateService) {}

  ngOnInit(): void {
    this.currentLanguage = this.translate.currentLang || this.translate.defaultLang || 'en';

    this.languageMenuItems = [
      {
        label: 'English',
        icon: 'pi pi-globe',
        command: () => this.switchLanguage('en')
      },
      {
        label: 'עברית',
        icon: 'pi pi-globe',
        command: () => this.switchLanguage('he')
      }
    ];
  }

  switchLanguage(lang: string): void {
    this.currentLanguage = lang;
    this.translate.use(lang);

    // Save language preference
    localStorage.setItem('app_language', lang);

    // Update HTML dir attribute for RTL support
    const htmlElement = document.documentElement;
    htmlElement.setAttribute('dir', lang === 'he' ? 'rtl' : 'ltr');
    htmlElement.setAttribute('lang', lang);
  }

  get languageLabel(): string {
    return this.currentLanguage === 'he' ? 'עברית' : 'English';
  }
}
