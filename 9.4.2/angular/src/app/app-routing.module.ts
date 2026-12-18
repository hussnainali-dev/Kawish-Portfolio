import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AppComponent } from './app.component';

const routes: Routes = [
  {
    path: '',
    component: AppComponent,
    children: [
      {
        path: '',
        loadChildren: () => import('./home/home.module').then((m) => m.HomeModule),
        data: { animation: 'OnePage' }
      },
      {
        path: 'projects/:slug',
        loadChildren: () => import('./project-detail/project-detail.module').then((m) => m.ProjectDetailModule),
        data: { animation: 'ProjectDetail' }
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
