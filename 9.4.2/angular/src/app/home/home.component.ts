import { AfterViewInit, ChangeDetectorRef, Component, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { PortfolioService } from '@app/core/services/portfolio.service';
import { ToastService } from '@app/core/services/toast.service';
import {
  ContactOptions,
  EducationCredential,
  EndorsementItem,
  EngineeringPillar,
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

  profile: ProfileSummary;
  adItems: string[];
  pillars: EngineeringPillar[];
  education: EducationCredential;
  expertise: string[];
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

  // Expandable experience details toggle
  expandedExpId: string | null = null;

  // Section filters & interactive states
  aboutTab: 'summary' | 'coverletter' | 'education' = 'summary';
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
    this.adItems = this.portfolioService.getAdMarqueeItems();
    this.pillars = this.portfolioService.getPillars();
    this.education = this.portfolioService.getEducation();
    this.expertise = this.portfolioService.getCoreExpertise();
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
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      this.typedRole = this.profile.specializations[0];
      this.portfolioService.getTechStack('all').forEach((t) => {
        this.techDisplayLevels[t.id] = t.level;
      });
      this.skillsAnimated = true;
    } else {
      this.typedRole = '';
      this.typeStep();
    }
  }

  ngAfterViewInit(): void {
    this.setupSkillsScrollCounter();
    this.cdr.detectChanges();
  }

  ngOnDestroy(): void {
    if (this.typeTimer) {
      clearTimeout(this.typeTimer);
    }
    this.skillsObserver?.disconnect();
  }

  scrollTo(sectionId: string): void {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  setAboutTab(tab: 'summary' | 'coverletter' | 'education'): void {
    this.aboutTab = tab;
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
    this.commentFeedback = 'Thank you! Your comment has been added to the carousel.';
    this.toastService.show('Feedback added to Endorsements');
  }

  getIconClass(icon: EngineeringPillar['icon']): string {
    switch (icon) {
      case 'layers': return 'fas fa-layer-group';
      case 'monitor': return 'fas fa-desktop';
      case 'cloud': return 'fas fa-cloud';
      case 'users': return 'fas fa-users';
    }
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
    const duration = 780;
    const start = performance.now();
    tiles.forEach((t) => {
      this.techDisplayLevels[t.id] = 1;
    });

    const step = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      tiles.forEach((t) => {
        this.techDisplayLevels[t.id] = Math.max(1, Math.round(1 + (t.level - 1) * eased));
      });
      this.cdr.markForCheck();
      if (progress < 1) {
        requestAnimationFrame(step);
      }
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
