import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardModule } from 'primeng/card';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [CommonModule, CardModule],
  template: `
    <p-card
      [header]="header"
      [subheader]="subheader"
      [styleClass]="'card-widget ' + styleClass"
    >
      <ng-template pTemplate="header" *ngIf="headerTemplate">
        <ng-content select="[header]"></ng-content>
      </ng-template>

      <ng-content></ng-content>

      <ng-template pTemplate="footer" *ngIf="footerTemplate">
        <ng-content select="[footer]"></ng-content>
      </ng-template>
    </p-card>
  `,
  styles: [`
    :host ::ng-deep .card-widget {
      margin-bottom: 1rem;

      .p-card-header {
        padding: 1.5rem;
      }

      .p-card-body {
        padding: 1.5rem;
      }

      .p-card-footer {
        padding: 1rem 1.5rem;
        background-color: var(--surface-ground);
      }
    }
  `]
})
export class CardWidget {
  @Input() header?: string;
  @Input() subheader?: string;
  @Input() styleClass = '';
  @Input() headerTemplate = false;
  @Input() footerTemplate = false;
}
