import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit {
  title = 'playstore';

  constructor(private translate: TranslateService) {
    // Set current language (can be from localStorage or browser language)
    const savedLang = localStorage.getItem('app_language') || 'en';
    translate.use(savedLang).subscribe(() => {
      // Set initial dir attribute for RTL support
      document.documentElement.setAttribute('dir', savedLang === 'he' ? 'rtl' : 'ltr');
      document.documentElement.setAttribute('lang', savedLang);
    });
  }

  ngOnInit(): void {
    // Initialization handled in constructor
  }
}
