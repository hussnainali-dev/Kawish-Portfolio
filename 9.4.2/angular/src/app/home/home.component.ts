import { AfterViewInit, ChangeDetectorRef, Component, ElementRef, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { PortfolioService } from '@app/core/services/portfolio.service';
import { ToastService } from '@app/core/services/toast.service';
import {
  ContactOptions,
  EndorsementItem,
  ExperienceItem,
  ProfileSummary,
  ProjectCaseStudy,
  ProjectCategory,
  TechCategory,
  TechSkillTile
} from '@app/core/models/portfolio.models';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('skillsGridEl') skillsGridEl?: ElementRef<HTMLElement>;
  @ViewChild('statsBarEl') statsBarEl?: ElementRef<HTMLElement>;

  profile: ProfileSummary;
  experiences: ExperienceItem[];
  featuredProjects: ProjectCaseStudy[];
  additionalProjects: ProjectCaseStudy[];
  techTiles: TechSkillTile[];
  selectedTech: TechSkillTile;
  endorsements: EndorsementItem[];
  activeEndorsementIndex = 0;
  contactOptions: ContactOptions;

  // Typewriter animation state
  typedRole = '';
  private roleIndex = 0;
  private charIndex = 0;
  private isDeleting = false;
  private typeTimer?: ReturnType<typeof setTimeout>;

  // Live scroll-triggered 1% -> Target% skill counter map
  techDisplayLevels: Record<string, number> = {};
  private skillsAnimated = false;
  private skillsObserver?: IntersectionObserver;
  private techSelectSub?: Subscription;

  // Animated stats bar counters (Experience, Apps Shipped, Featured Systems, English Level)
  statYears = 1;
  statApps = 1;
  statSystems = 1;
  statEnglish = 'A1';
  statYearsPct = 4;
  statAppsPct = 4;
  statSystemsPct = 4;
  statEnglishPct = 4;
  private statsAnimated = false;
  private statsObserver?: IntersectionObserver;

  // Expandable experience details toggle
  expandedExpId: string | null = null;

  // Filters
  activeTechCategory: TechCategory = 'all';
  activeProjectCategory: ProjectCategory = 'all';

  // Comment / Feedback form
  commentForm: FormGroup;
  commentFeedback = '';

  // "Let's Talk" Contact & Budget selector state
  selectedProjectType: string;
  selectedBudget: string;
  selectedChannel: string;
  contactForm: FormGroup;
  feedbackMessage = '';
  feedbackStatus: 'ok' | 'err' | '' = '';

  readonly coreServices = [
    {
      icon: 'fas fa-layer-group',
      title: 'Backend & API Architecture',
      description:
        'Scalable ASP.NET Core, C#, Clean Architecture, SOLID services, RESTful APIs, and optimized SQL Server databases.'
    },
    {
      icon: 'fas fa-laptop-code',
      title: 'Full-Stack SaaS & ERP',
      description:
        'Multi-tenant enterprise platforms built with Angular, Flutter Desktop/Mobile, Stripe billing, and DocuSign workflows.'
    },
    {
      icon: 'fas fa-cloud',
      title: 'Cloud, IoT & DevOps',
      description:
        'Microsoft Azure, Azure AI & Translation, AWS IoT/MQTT real-time PLC telemetry, Docker, and Azure Pipelines CI/CD.'
    }
  ];

  readonly techFilters: { key: TechCategory; label: string }[] = [
    { key: 'all', label: 'All' },
    { key: 'backend', label: 'Backend & Core' },
    { key: 'frontend', label: 'Frontend & Mobile' },
    { key: 'cloud', label: 'Cloud & DevOps' },
    { key: 'database', label: 'Database & Tools' }
  ];

  readonly projectFilters: { key: ProjectCategory; label: string }[] = [
    { key: 'all', label: 'All Projects' },
    { key: 'saas', label: 'SaaS & ERP' },
    { key: 'iot', label: 'Cloud & IoT' },
    { key: 'govtech', label: 'GovTech' },
    { key: 'mobile', label: 'Mobile' }
  ];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private cdr: ChangeDetectorRef,
    private portfolioService: PortfolioService,
    private toastService: ToastService
  ) {
    this.profile = this.portfolioService.getProfile();
    this.experiences = this.portfolioService.getExperience();
    this.featuredProjects = this.portfolioService.getFeaturedProjects('all');
    this.additionalProjects = this.portfolioService.getAdditionalProjects('all');
    this.techTiles = this.portfolioService.getTechStack('all');
    this.selectedTech = this.techTiles[0];
    this.endorsements = this.portfolioService.getEndorsements();
    this.contactOptions = this.portfolioService.getContactOptions();

    this.portfolioService.getTechStack('all').forEach((t) => {
      this.techDisplayLevels[t.id] = 1;
    });

    this.selectedProjectType = this.contactOptions.projectTypes[0];
    this.selectedBudget = this.contactOptions.budgetTiers[1];
    this.selectedChannel = this.contactOptions.communicationChannels[0].id;

    this.commentForm = this.fb.group({
      author: ['', [Validators.required, Validators.minLength(2)]],
      role: [''],
      quote: ['', [Validators.required, Validators.minLength(10)]]
    });

    this.contactForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      message: ['', [Validators.required, Validators.minLength(8)]]
    });
  }

  ngOnInit(): void {
    this.techSelectSub = this.portfolioService.selectedTechId$.subscribe((techId) => {
      if (!techId) return;
      const allTiles = this.portfolioService.getTechStack('all');
      const matched = allTiles.find((t) => t.id === techId);
      if (matched) {
        this.activeTechCategory = 'all';
        this.techTiles = allTiles;
        this.selectedTech = matched;
        this.cdr.markForCheck();
      }
    });

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      this.typedRole = this.profile.specializations[0];
      this.statYears = 6;
      this.statApps = 20;
      this.statSystems = 11;
      this.statEnglish = 'C1';
      this.statYearsPct = 100;
      this.statAppsPct = 100;
      this.statSystemsPct = 100;
      this.statEnglishPct = 95;
      this.portfolioService.getTechStack('all').forEach((t) => {
        this.techDisplayLevels[t.id] = t.level;
      });
      this.skillsAnimated = true;
      this.statsAnimated = true;
    } else {
      this.typedRole = '';
      this.typeStep();
    }
  }

  ngAfterViewInit(): void {
    this.setupSkillsScrollCounter();
    this.setupStatsScrollCounter();
    this.cdr.detectChanges();
  }

  ngOnDestroy(): void {
    if (this.typeTimer) clearTimeout(this.typeTimer);
    this.skillsObserver?.disconnect();
    this.statsObserver?.disconnect();
    this.techSelectSub?.unsubscribe();
  }

  scrollTo(sectionId: string): void {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  setTechCategory(cat: TechCategory): void {
    this.activeTechCategory = cat;
    this.techTiles = this.portfolioService.getTechStack(cat);
    if (this.techTiles.length && !this.techTiles.some((t) => t.id === this.selectedTech.id)) {
      this.selectedTech = this.techTiles[0];
    }
    if (this.skillsAnimated) {
      this.runSkillCounters(this.techTiles);
    }
  }

  selectTech(tile: TechSkillTile): void {
    this.selectedTech = tile;
  }

  toggleExpDetails(id: string): void {
    this.expandedExpId = this.expandedExpId === id ? null : id;
  }

  setProjectCategory(cat: ProjectCategory): void {
    this.activeProjectCategory = cat;
    this.featuredProjects = this.portfolioService.getFeaturedProjects(cat);
    this.additionalProjects = this.portfolioService.getAdditionalProjects(cat);
  }

  openProjectDetail(project: ProjectCaseStudy): void {
    this.router.navigate(['/projects', project.slug]);
  }

  selectEndorsement(idx: number): void {
    this.activeEndorsementIndex = idx;
  }

  nextEndorsement(): void {
    this.activeEndorsementIndex = (this.activeEndorsementIndex + 1) % this.endorsements.length;
  }

  prevEndorsement(): void {
    this.activeEndorsementIndex =
      (this.activeEndorsementIndex - 1 + this.endorsements.length) % this.endorsements.length;
  }

  submitComment(): void {
    if (this.commentForm.invalid) {
      this.commentForm.markAllAsTouched();
      this.commentFeedback = 'Please enter your name and at least a short comment.';
      return;
    }
    const { author, role, quote } = this.commentForm.value;
    this.portfolioService.addEndorsement(author, role || 'Visitor Feedback', quote);
    this.endorsements = this.portfolioService.getEndorsements();
    this.activeEndorsementIndex = 0;
    this.commentForm.reset();
    this.commentFeedback = 'Thank you! Your comment has been added.';
    this.toastService.show('Comment added to Endorsements');
  }

  copyValue(value: string, label: string): void {
    this.toastService.copyText(value, label);
  }

  submitInquiry(viaWhatsApp = false): void {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      this.feedbackStatus = 'err';
      this.feedbackMessage = 'Please enter your name, a valid email address, and project details.';
      return;
    }

    const { name, email, message } = this.contactForm.value;
    const summaryText =
      `Name: ${name}\nEmail: ${email}\nProject Type: ${this.selectedProjectType}\n` +
      `Budget Range: ${this.selectedBudget}\nPreferred Channel: ${this.selectedChannel}\n\nDetails:\n${message}`;

    if (viaWhatsApp) {
      const waText = encodeURIComponent(`Hi Muhammad Kawish,\n\n${summaryText}`);
      window.open(`${this.profile.whatsappUrl}?text=${waText}`, '_blank', 'noopener,noreferrer');
      this.feedbackStatus = 'ok';
      this.feedbackMessage = 'WhatsApp chat opened with your project & budget brief.';
      this.toastService.show('Opened WhatsApp with your project brief');
      return;
    }

    const subject = encodeURIComponent(`[Let's Talk] ${this.selectedProjectType} (${this.selectedBudget}) — ${name}`);
    const body = encodeURIComponent(summaryText);
    window.location.href = `mailto:${this.profile.email}?subject=${subject}&body=${body}`;

    this.feedbackStatus = 'ok';
    this.feedbackMessage = `Email draft opened for ${this.profile.email} with your budget and channel preferences.`;
    this.toastService.show('Email draft opened with your brief');
    this.contactForm.reset();
  }

  get averageSkillDisplay(): number {
    if (!this.techTiles.length) return 1;
    const sum = this.techTiles.reduce((acc, t) => acc + (this.techDisplayLevels[t.id] || 1), 0);
    return Math.round(sum / this.techTiles.length);
  }

  private setupStatsScrollCounter(): void {
    const el = this.statsBarEl?.nativeElement;
    if (!el || typeof IntersectionObserver === 'undefined' || this.statsAnimated) return;

    const cefrLevels = ['A1', 'A2', 'B1', 'B2', 'C1'];
    this.statsObserver = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting) && !this.statsAnimated) {
          this.statsAnimated = true;
          const start = performance.now();
          const duration = 1800;
          const step = (now: number) => {
            const p = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - p, 2.1);
            this.statYears = Math.max(1, Math.round(1 + 5 * eased));
            this.statApps = Math.max(1, Math.round(1 + 19 * eased));
            this.statSystems = Math.max(1, Math.round(1 + 10 * eased));
            this.statEnglish = cefrLevels[Math.min(4, Math.floor(eased * 4.99))];

            this.statYearsPct = Math.round(6 + 94 * eased);
            this.statAppsPct = Math.round(6 + 94 * eased);
            this.statSystemsPct = Math.round(6 + 94 * eased);
            this.statEnglishPct = Math.round(6 + 89 * eased);

            this.cdr.markForCheck();
            if (p < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
          this.statsObserver?.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    this.statsObserver.observe(el);
  }

  private setupSkillsScrollCounter(): void {
    const el = this.skillsGridEl?.nativeElement;
    if (!el || typeof IntersectionObserver === 'undefined' || this.skillsAnimated) return;

    this.skillsObserver = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting) && !this.skillsAnimated) {
          this.skillsAnimated = true;
          this.runSkillCounters(this.techTiles);
          this.skillsObserver?.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    this.skillsObserver.observe(el);
  }

  private runSkillCounters(tiles: TechSkillTile[]): void {
    const duration = 2600;
    const start = performance.now();
    tiles.forEach((t) => {
      this.techDisplayLevels[t.id] = 1;
    });

    const step = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 1.8);
      tiles.forEach((t) => {
        this.techDisplayLevels[t.id] = Math.max(1, Math.round(1 + (t.level - 1) * eased));
      });
      this.cdr.markForCheck();
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  private typeStep(): void {
    const roles = this.profile.specializations;
    const current = roles[this.roleIndex];

    if (!this.isDeleting) {
      this.charIndex++;
      this.typedRole = current.slice(0, this.charIndex);
      if (this.charIndex >= current.length) {
        this.isDeleting = true;
        this.typeTimer = setTimeout(() => this.typeStep(), 1800);
        return;
      }
      this.typeTimer = setTimeout(() => this.typeStep(), 55);
    } else {
      this.charIndex--;
      this.typedRole = current.slice(0, this.charIndex);
      if (this.charIndex <= 0) {
        this.isDeleting = false;
        this.roleIndex = (this.roleIndex + 1) % roles.length;
        this.typeTimer = setTimeout(() => this.typeStep(), 320);
        return;
      }
      this.typeTimer = setTimeout(() => this.typeStep(), 28);
    }
  }
}
