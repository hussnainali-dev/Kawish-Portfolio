import { NgModule } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { PortfolioSharedModule } from '@app/portfolio-shared/portfolio-shared.module';
import { HomeRoutingModule } from './home-routing.module';
import { HomeComponent } from './home.component';

@NgModule({
  declarations: [HomeComponent],
  imports: [PortfolioSharedModule, ReactiveFormsModule, HomeRoutingModule]
})
export class HomeModule {}
