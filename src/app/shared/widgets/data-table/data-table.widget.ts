import { Component, EventEmitter, Input, Output, TemplateRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';

export interface TableColumn {
  field: string;
  header: string;
  sortable?: boolean;
  filterable?: boolean;
  width?: string;
  template?: TemplateRef<any>;
}

export interface TableAction {
  label?: string;
  icon: string;
  severity?: 'success' | 'info' | 'warn' | 'danger' | 'help' | 'secondary' | 'contrast';
  tooltip?: string;
  action: (rowData: any) => void;
  visible?: (rowData: any) => boolean;
}

@Component({
  selector: 'app-data-table',
  standalone: true,
  imports: [CommonModule, TableModule],
  template: `
    <p-table
      [value]="data"
      [columns]="columns"
      [paginator]="paginator"
      [rows]="rows"
      [rowsPerPageOptions]="rowsPerPageOptions"
      [loading]="loading"
      [responsive]="true"
      [sortField]="sortField"
      [sortOrder]="sortOrder"
      [globalFilterFields]="globalFilterFields"
      [styleClass]="'data-table-widget ' + styleClass"
      (onRowSelect)="handleRowSelect($event)"
      (onRowUnselect)="handleRowUnselect($event)"
    >
      <ng-template pTemplate="caption" *ngIf="caption">
        {{ caption }}
      </ng-template>

      <ng-template pTemplate="header">
        <tr>
          <th *ngFor="let col of columns" [pSortableColumn]="col.sortable ? col.field : undefined">
            {{ col.header }}
            <p-sortIcon *ngIf="col.sortable" [field]="col.field" />
          </th>
          <th *ngIf="actions && actions.length > 0">Actions</th>
        </tr>
      </ng-template>

      <ng-template pTemplate="body" let-rowData>
        <tr [pSelectableRow]="rowData">
          <td *ngFor="let col of columns">
            <ng-container *ngIf="col.template; else defaultCell">
              <ng-container *ngTemplateOutlet="col.template; context: { $implicit: rowData }"></ng-container>
            </ng-container>
            <ng-template #defaultCell>
              {{ getNestedProperty(rowData, col.field) }}
            </ng-template>
          </td>
          <td *ngIf="actions && actions.length > 0">
            <ng-container *ngFor="let action of actions">
              <button
                *ngIf="!action.visible || action.visible(rowData)"
                pButton
                [icon]="action.icon"
                [label]="action.label"
                [severity]="action.severity"
                [pTooltip]="action.tooltip"
                class="p-button-sm p-button-text"
                (click)="action.action(rowData)"
              ></button>
            </ng-container>
          </td>
        </tr>
      </ng-template>

      <ng-template pTemplate="emptymessage">
        <tr>
          <td [attr.colspan]="columns.length + (actions && actions.length > 0 ? 1 : 0)">
            {{ emptyMessage }}
          </td>
        </tr>
      </ng-template>
    </p-table>
  `,
  styles: [`
    :host ::ng-deep .data-table-widget {
      .p-datatable-header {
        background-color: var(--surface-card);
        border: 1px solid var(--surface-border);
        padding: 1rem;
        font-weight: 600;
      }

      .p-datatable-thead > tr > th {
        background-color: var(--surface-section);
        padding: 1rem;
      }

      .p-datatable-tbody > tr > td {
        padding: 1rem;
      }

      .p-button-sm {
        margin-right: 0.5rem;

        &:last-child {
          margin-right: 0;
        }
      }
    }

    // RTL support
    [dir="rtl"] :host ::ng-deep .data-table-widget {
      .p-button-sm {
        margin-right: 0;
        margin-left: 0.5rem;

        &:last-child {
          margin-left: 0;
        }
      }
    }
  `]
})
export class DataTableWidget {
  @Input() data: any[] = [];
  @Input() columns: TableColumn[] = [];
  @Input() actions?: TableAction[];
  @Input() paginator = true;
  @Input() rows = 10;
  @Input() rowsPerPageOptions = [5, 10, 25, 50];
  @Input() loading = false;
  @Input() caption?: string;
  @Input() emptyMessage = 'No data available';
  @Input() sortField?: string;
  @Input() sortOrder: number = 1;
  @Input() globalFilterFields?: string[];
  @Input() styleClass = '';

  @Output() rowSelect = new EventEmitter<any>();
  @Output() rowUnselect = new EventEmitter<any>();

  handleRowSelect(event: any): void {
    this.rowSelect.emit(event.data);
  }

  handleRowUnselect(event: any): void {
    this.rowUnselect.emit(event.data);
  }

  getNestedProperty(obj: any, path: string): any {
    return path.split('.').reduce((prev, curr) => prev?.[curr], obj);
  }
}
