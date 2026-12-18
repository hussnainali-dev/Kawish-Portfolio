import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { PortfolioService } from '@app/core/services/portfolio.service';
import { ProjectCaseStudy } from '@app/core/models/portfolio.models';

@Component({
  selector: 'app-project-detail',
  templateUrl: './project-detail.component.html',
  styleUrls: ['./project-detail.component.css']
})
export class ProjectDetailComponent implements OnInit, OnDestroy {
  project?: ProjectCaseStudy;
  prevProject?: ProjectCaseStudy;
  nextProject?: ProjectCaseStudy;
  private sub?: Subscription;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private portfolioService: PortfolioService
  ) {}

  ngOnInit(): void {
    this.sub = this.route.paramMap.subscribe((params) => {
      const slug = params.get('slug') || '';
      this.project = this.portfolioService.getProjectBySlug(slug);
      if (!this.project) {
        this.router.navigate(['/']);
        return;
      }
      const adj = this.portfolioService.getAdjacentProjects(slug);
      this.prevProject = adj.prev;
      this.nextProject = adj.next;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }

  backToProjects(): void {
    this.router.navigate(['/'], { fragment: 'projects' }).then(() => {
      setTimeout(() => {
        const el = document.getElementById('projects');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 220);
    });
  }

  discussProject(): void {
    this.router.navigate(['/'], { fragment: 'contact' }).then(() => {
      setTimeout(() => {
        const el = document.getElementById('contact');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 220);
    });
  }

  goToProject(slug: string): void {
    this.router.navigate(['/projects', slug]);
  }
}
