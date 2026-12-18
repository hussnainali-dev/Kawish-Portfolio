import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RevealOnScrollDirective } from './directives/reveal-on-scroll.directive';
import { TiltCardDirective } from './directives/tilt-card.directive';
import { ProjectModalComponent } from './components/project-modal/project-modal.component';
import { TechIconComponent } from './components/tech-icon/tech-icon.component';

@NgModule({
  declarations: [RevealOnScrollDirective, TiltCardDirective, ProjectModalComponent, TechIconComponent],
  imports: [CommonModule],
  exports: [CommonModule, RevealOnScrollDirective, TiltCardDirective, ProjectModalComponent, TechIconComponent]
})
export class PortfolioSharedModule {}
