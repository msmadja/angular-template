import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { TooltipModule } from 'primeng/tooltip';

@Component({
  selector: 'app-button',
  standalone: true,
  imports: [CommonModule, ButtonModule, TooltipModule],
  template: `
    <p-button
      [label]="label"
      [icon]="icon"
      [iconPos]="iconPos"
      [severity]="severity"
      [outlined]="outlined"
      [text]="text"
      [raised]="raised"
      [rounded]="rounded"
      [size]="size"
      [disabled]="disabled"
      [loading]="loading"
      [pTooltip]="tooltip"
      [tooltipPosition]="tooltipPosition"
      [styleClass]="styleClass"
      (onClick)="handleClick($event)"
    />
  `,
  styles: []
})
export class ButtonWidget {
  @Input() label?: string;
  @Input() icon?: string;
  @Input() iconPos: 'left' | 'right' | 'top' | 'bottom' = 'left';
  @Input() severity: 'success' | 'info' | 'warn' | 'danger' | 'help' | 'secondary' | 'contrast' | undefined;
  @Input() outlined = false;
  @Input() text = false;
  @Input() raised = false;
  @Input() rounded = false;
  @Input() size: 'small' | 'large' | undefined;
  @Input() disabled = false;
  @Input() loading = false;
  @Input() tooltip?: string;
  @Input() tooltipPosition: 'top' | 'bottom' | 'left' | 'right' = 'top';
  @Input() styleClass?: string;

  @Output() onClick = new EventEmitter<Event>();

  handleClick(event: Event): void {
    if (!this.disabled && !this.loading) {
      this.onClick.emit(event);
    }
  }
}
