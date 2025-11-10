import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./shell/shell.component').then(m => m.ShellComponent),
    children: [
      {
        path: '',
        redirectTo: 'cd',
        pathMatch: 'full'
      },
      {
        path: 'cd',
        loadComponent: () => import('./cd-operations/cd-list/cd-list.component').then(m => m.CdListComponent)
      },
      {
        path: 'cd/new',
        loadComponent: () => import('./cd-operations/cd-create/cd-create.component').then(m => m.CdCreateComponent)
      },
      {
        path: 'cd/:id/edit',
        loadComponent: () => import('./cd-operations/cd-edit/cd-edit.component').then(m => m.CdEditComponent)
      },
      {
        path: 'cd/:id',
        loadComponent: () => import('./cd-operations/cd-detail/cd-detail.component').then(m => m.CdDetailComponent)
      }
    ]
  }
];
