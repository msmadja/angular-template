import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { TooltipModule } from 'primeng/tooltip';
import { CdService } from '../services/cd.service';
import { Cd } from '../../shared/models/cd.model';

@Component({
  selector: 'app-cd-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    TranslateModule,
    TableModule,
    ButtonModule,
    CardModule,
    TooltipModule
  ],
  templateUrl: './cd-list.component.html',
  styleUrl: './cd-list.component.scss'
})
export class CdListComponent implements OnInit {
  cds: Cd[] = [];
  loading = false;

  constructor(private cdService: CdService) {}

  ngOnInit(): void {
    this.loadCds();
  }

  loadCds(): void {
    this.loading = true;
    this.cdService.getCds().subscribe({
      next: (cds) => {
        this.cds = cds;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading CDs:', error);
        this.loading = false;
      }
    });
  }

  deleteCd(id: string): void {
    if (confirm('Are you sure you want to delete this CD?')) {
      this.cdService.deleteCd(id).subscribe({
        next: () => {
          this.cds = this.cds.filter(cd => cd.id !== id);
        },
        error: (error) => {
          console.error('Error deleting CD:', error);
        }
      });
    }
  }
}
