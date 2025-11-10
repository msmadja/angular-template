import { Component, OnInit } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';

import { TranslateModule } from '@ngx-translate/core';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { ImageModule } from 'primeng/image';
import { TagModule } from 'primeng/tag';

import { Cd } from '../../shared/models/cd.model';
import { CdService } from '../services/cd.service';

@Component({
  selector: 'app-cd-detail',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    TranslateModule,
    CardModule,
    ButtonModule,
    ImageModule,
    TagModule
  ],
  templateUrl: './cd-detail.component.html',
  styleUrl: './cd-detail.component.scss'
})
export class CdDetailComponent implements OnInit {
  cd?: Cd;
  loading = true;
  error?: string;

  constructor(
    private route: ActivatedRoute,
    private location: Location,
    private cdService: CdService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadCd(id);
    } else {
      this.error = 'No CD ID provided';
      this.loading = false;
    }
  }

  loadCd(id: string): void {
    this.loading = true;
    this.cdService.getCdById(id).subscribe({
      next: (cd) => {
        this.cd = cd;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading CD:', error);
        this.error = 'Failed to load CD details';
        this.loading = false;
      }
    });
  }

  goBack(): void {
    this.location.back();
  }

  editCd(): void {
    // TODO: Navigate to edit form
    this.router.navigate(['/cd', this.cd?.id, 'edit']);
    console.log('Edit CD:', this.cd);
  }

  deleteCd(): void {
    if (this.cd && confirm('Are you sure you want to delete this CD?')) {
      this.cdService.deleteCd(this.cd.id).subscribe({
        next: () => {
          this.goBack();
        },
        error: (error) => {
          console.error('Error deleting CD:', error);
          this.error = 'Failed to delete CD';
        }
      });
    }
  }
}
