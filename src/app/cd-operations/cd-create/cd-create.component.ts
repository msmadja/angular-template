import { Component } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { Router } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';

import { Cd } from '../../shared/models/cd.model';
import { CdService } from '../services/cd.service';
import { CdFormWidget } from '../widgets/cd-form/cd-form.widget';

@Component({
  selector: 'app-cd-create',
  standalone: true,
  imports: [
    CommonModule,
    TranslateModule,
    CardModule,
    ButtonModule,
    CdFormWidget
  ],
  templateUrl: './cd-create.component.html',
  styleUrl: './cd-create.component.scss'
})
export class CdCreateComponent {
  loading = false;
  error?: string;

  constructor(
    private router: Router,
    private location: Location,
    private cdService: CdService
  ) {}

  onFormSubmit(cd: Cd): void {
    this.loading = true;
    this.error = undefined;

    this.cdService.createCd(cd).subscribe({
      next: (createdCd) => {
        this.loading = false;
        // Navigate to the CD list or detail page
        this.router.navigate(['/cd', createdCd.id]);
      },
      error: (error) => {
        console.error('Error creating CD:', error);
        this.error = 'Failed to create CD';
        this.loading = false;
      }
    });
  }

  onFormCancel(): void {
    this.location.back();
  }
}
