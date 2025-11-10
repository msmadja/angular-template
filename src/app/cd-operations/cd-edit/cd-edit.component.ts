import { Component, OnInit } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { ProgressSpinnerModule } from 'primeng/progressspinner';

import { Cd } from '../../shared/models/cd.model';
import { CdService } from '../services/cd.service';
import { CdFormWidget } from '../widgets/cd-form/cd-form.widget';

@Component({
  selector: 'app-cd-edit',
  standalone: true,
  imports: [
    CommonModule,
    TranslateModule,
    CardModule,
    ButtonModule,
    ProgressSpinnerModule,
    CdFormWidget
  ],
  templateUrl: './cd-edit.component.html'
})
export class CdEditComponent implements OnInit {
  cd?: Cd;
  loading = true;
  saving = false;
  error?: string;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private location: Location,
    private cdService: CdService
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

  private loadCd(id: string): void {
    this.loading = true;
    this.error = undefined;

    this.cdService.getCdById(id).subscribe({
      next: (cd) => {
        this.cd = cd;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading CD:', error);
        this.error = 'Failed to load CD';
        this.loading = false;
      }
    });
  }

  onFormSubmit(cd: Cd): void {
    if (!this.cd?.id) {
      return;
    }

    this.saving = true;
    this.error = undefined;

    this.cdService.updateCd(this.cd.id, cd).subscribe({
      next: (updatedCd) => {
        this.saving = false;
        // Navigate to the CD detail page
        this.router.navigate(['/cd', updatedCd.id]);
      },
      error: (error) => {
        console.error('Error updating CD:', error);
        this.error = 'Failed to update CD';
        this.saving = false;
      }
    });
  }

  onFormCancel(): void {
    this.location.back();
  }
}
