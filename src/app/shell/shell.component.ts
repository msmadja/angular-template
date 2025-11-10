import { Component, Input, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { HeaderComponent } from './header/header.component';
import { SidebarComponent } from './sidebar/sidebar.component';
import { FooterComponent } from './footer/footer.component';

/**
 * Shell Component
 * Configurable layout component that composes header, sidebar, footer, and content
 * Can be configured via @Input parameters or route data
 */
@Component({
  selector: 'app-shell',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    HeaderComponent,
    SidebarComponent,
    FooterComponent
  ],
  templateUrl: './shell.component.html',
  styleUrl: './shell.component.scss'
})
export class ShellComponent implements OnInit, OnDestroy {
  @Input() showHeader = true;
  @Input() showSidebar = true;
  @Input() showFooter = true;
  @Input() contentClass = '';

  sidebarPosition: 'left' | 'right' = 'left';
  private destroy$ = new Subject<void>();

  constructor(private translate: TranslateService) {}

  ngOnInit(): void {
    const currentLang = localStorage.getItem('app_language') || this.translate.defaultLang || 'en';
    this.updateDirection(currentLang);

    this.translate.onLangChange
      .pipe(takeUntil(this.destroy$))
      .subscribe(event => {
        this.updateDirection(event.lang);
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private updateDirection(lang: string): void {
    const isRtl = lang === 'he';
    // Set dir attribute on html element for PrimeFlex RTL support
    document.documentElement.setAttribute('dir', isRtl ? 'rtl' : 'ltr');
    this.sidebarPosition = isRtl ? 'right' : 'left';
  }
}
