import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { MenuModule } from 'primeng/menu';
import { MenuItem } from 'primeng/api';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule, TranslateModule, MenuModule],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss'
})
export class SidebarComponent implements OnInit {
  @Input() position: 'left' | 'right' = 'left';

  menuItems: MenuItem[] = [];

  ngOnInit(): void {
    this.menuItems = [
      {
        label: 'navigation.home',
        icon: 'pi pi-home',
        routerLink: ['/']
      },
      {
        label: 'navigation.cds',
        icon: 'pi pi-circle',
        routerLink: ['/cd']
      },
      {
        label: 'navigation.about',
        icon: 'pi pi-info-circle',
        routerLink: ['/about']
      }
    ];
  }
}
