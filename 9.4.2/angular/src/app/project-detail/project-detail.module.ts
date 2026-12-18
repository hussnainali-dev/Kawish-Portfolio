import { NgModule } from '@angular/core';
import { PortfolioSharedModule } from '@app/portfolio-shared/portfolio-shared.module';
import { ProjectDetailRoutingModule } from './project-detail-routing.module';
import { ProjectDetailComponent } from './project-detail.component';

@NgModule({
  declarations: [ProjectDetailComponent],
  imports: [PortfolioSharedModule, ProjectDetailRoutingModule]
})
export class ProjectDetailModule {}
