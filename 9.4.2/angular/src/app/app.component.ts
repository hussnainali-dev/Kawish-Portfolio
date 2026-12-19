import { AfterViewInit, ChangeDetectorRef, Component, ElementRef, HostListener, NgZone, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NavigationEnd, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { filter } from 'rxjs/operators';
import { PortfolioService } from './core/services/portfolio.service';
import { ToastService } from './core/services/toast.service';
import { ExperienceItem, ProfileSummary, ProjectCaseStudy, TechSkillTile } from './core/models/portfolio.models';

export type NavSection = 'home' | 'services' | 'projects' | 'skills' | 'experience' | 'contact';

@Component({
  selector: 'app-shell',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('searchInputEl') searchInputEl?: ElementRef<HTMLInputElement>;

  profile: ProfileSummary;
  scrollPercent = 0;
  showGoTop = false;
  isScrolled = false;
  mobileMenuOpen = false;
  activeSection: NavSection = 'home';
  isProjectDetailRoute = false;
  toastMessage: string | null = null;
  newsletterForm: FormGroup;
  newsletterMsg = '';

  // Navbar Search Overlay State
  searchOpen = false;
  searchQuery = '';
  searchProjects: ProjectCaseStudy[] = [];
  searchSkills: TechSkillTile[] = [];
  searchExperiences: ExperienceItem[] = [];
  private allProjects: ProjectCaseStudy[] = [];
  private allSkills: TechSkillTile[] = [];
  private allExperiences: ExperienceItem[] = [];

  // Custom animated cursor state
  cursorEnabled = false;
  cursorVisible = false;
  cursorHover = false;
  cursorDotX = -100;
  cursorDotY = -100;
  cursorRingX = -100;
  cursorRingY = -100;

  readonly navItems: { id: NavSection; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'services', label: 'Services' },
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Tech Stack' },
    { id: 'experience', label: 'Experience' },
    { id: 'contact', label: 'Contact' }
  ];

  private subs = new Subscription();
  private rafId?: number;
  private targetX = -100;
  private targetY = -100;

  constructor(
    private fb: FormBuilder,
    private portfolioService: PortfolioService,
    private toastService: ToastService,
    private router: Router,
    private cdr: ChangeDetectorRef,
    private ngZone: NgZone
  ) {
    this.profile = this.portfolioService.getProfile();
    this.allProjects = this.portfolioService.getAllProjects('all');
    this.allSkills = this.portfolioService.getTechStack('all');
    this.allExperiences = this.portfolioService.getExperience();
    this.updateSearchResults('');
    this.newsletterForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]]
    });
  }

  ngOnInit(): void {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.cursorEnabled = isFinePointer && !reducedMotion;

    this.subs.add(
      this.toastService.message$.subscribe((msg) => {
        this.toastMessage = msg;
      })
    );

    this.subs.add(
      this.router.events.pipe(filter((e) => e instanceof NavigationEnd)).subscribe((event) => {
        this.mobileMenuOpen = false;
        const nav = event as NavigationEnd;
        const url = nav.urlAfterRedirects;
        this.isProjectDetailRoute = url.startsWith('/projects/');
        if (this.isProjectDetailRoute) {
          this.activeSection = 'projects';
        }
        this.updateScroll();
        this.cdr.markForCheck();
      })
    );

    if (this.cursorEnabled) {
      this.startCursorLoop();
    }
  }

  ngAfterViewInit(): void {
    this.updateScroll();
    this.cdr.detectChanges();
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
    }
  }

  @HostListener('document:keydown', ['$event'])
  onKeyDown(event: KeyboardEvent): void {
    if (event.key === 'Escape' && this.searchOpen) {
      this.closeSearch();
      return;
    }
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      this.openSearch();
    }
  }

  @HostListener('window:scroll')
  onWindowScroll(): void {
    this.updateScroll();
  }

  @HostListener('document:pointermove', ['$event'])
  onPointerMove(event: PointerEvent): void {
    if (!this.cursorEnabled) return;
    this.cursorVisible = true;
    this.targetX = event.clientX;
    this.targetY = event.clientY;
    this.cursorDotX = event.clientX;
    this.cursorDotY = event.clientY;

    const target = event.target as HTMLElement | null;
    const interactive = target?.closest('a, button, input, select, textarea, .persona-card, .tech-tile, .portfolio-card, [role="button"]');
    this.cursorHover = Boolean(interactive);
  }

  @HostListener('document:pointerleave')
  onPointerLeave(): void {
    this.cursorVisible = false;
  }

  scrollToSection(sectionId: NavSection): void {
    this.mobileMenuOpen = false;
    this.activeSection = sectionId;

    if (this.isProjectDetailRoute) {
      this.router.navigate(['/']).then(() => {
        setTimeout(() => this.scrollElementIntoView(sectionId), 200);
      });
      return;
    }

    this.scrollElementIntoView(sectionId);
  }

  scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  toggleMobileMenu(): void {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }

  toggleSearch(): void {
    if (this.searchOpen) {
      this.closeSearch();
    } else {
      this.openSearch();
    }
  }

  openSearch(): void {
    this.mobileMenuOpen = false;
    this.searchOpen = true;
    this.updateSearchResults(this.searchQuery);
    setTimeout(() => {
      this.searchInputEl?.nativeElement.focus();
    }, 40);
  }

  closeSearch(): void {
    this.searchOpen = false;
  }

  onSearchInput(event: Event): void {
    const val = (event.target as HTMLInputElement).value || '';
    this.searchQuery = val;
    this.updateSearchResults(val);
  }

  clearSearch(): void {
    this.searchQuery = '';
    this.updateSearchResults('');
    this.searchInputEl?.nativeElement.focus();
  }

  openSearchProject(project: ProjectCaseStudy): void {
    this.closeSearch();
    this.router.navigate(['/projects', project.slug]);
  }

  openSearchSkill(skill: TechSkillTile): void {
    this.closeSearch();
    this.portfolioService.selectTechSkill(skill.id);
    this.scrollToSection('skills');
  }

  openSearchExperience(): void {
    this.closeSearch();
    this.scrollToSection('experience');
  }

  get hasSearchResults(): boolean {
    return this.searchProjects.length > 0 || this.searchSkills.length > 0 || this.searchExperiences.length > 0;
  }

  private updateSearchResults(raw: string): void {
    const q = raw.trim().toLowerCase();
    if (!q) {
      this.searchProjects = this.allProjects.filter((p) => p.featured).slice(0, 4);
      this.searchSkills = this.allSkills.slice(0, 6);
      this.searchExperiences = [];
      return;
    }

    this.searchProjects = this.allProjects.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.domain.toLowerCase().includes(q) ||
        p.organization.toLowerCase().includes(q) ||
        p.shortSummary.toLowerCase().includes(q) ||
        p.techStack.some((t) => t.toLowerCase().includes(q))
    );

    this.searchSkills = this.allSkills.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.categoryLabel.toLowerCase().includes(q) ||
        s.usage.toLowerCase().includes(q)
    );

    this.searchExperiences = this.allExperiences.filter(
      (e) =>
        e.role.toLowerCase().includes(q) ||
        e.company.toLowerCase().includes(q) ||
        e.summary.toLowerCase().includes(q) ||
        e.stack.some((t) => t.toLowerCase().includes(q))
    );
  }

  joinUpdates(): void {
    if (this.newsletterForm.invalid) {
      this.newsletterMsg = 'Please enter a valid email address.';
      return;
    }
    this.newsletterMsg = 'Subscribed! Thanks for connecting with Muhammad Kawish.';
    this.toastService.show('Subscribed to portfolio updates');
    this.newsletterForm.reset();
  }

  private scrollElementIntoView(sectionId: NavSection): void {
    if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(sectionId);
    if (!el) return;

    const headerEl = document.querySelector('.site-header') as HTMLElement | null;
    const headerHeight = headerEl ? headerEl.getBoundingClientRect().height : 82;
    const extraOffset = sectionId === 'contact' ? 4 : 30;
    const targetTop = Math.max(0, el.getBoundingClientRect().top + window.scrollY - headerHeight + extraOffset);

    window.scrollTo({ top: targetTop, behavior: 'smooth' });
  }

  private updateScroll(): void {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    this.scrollPercent = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
    this.isScrolled = scrollTop > 30;
    this.showGoTop = scrollTop > 360;

    if (this.isProjectDetailRoute) {
      this.activeSection = 'projects';
      return;
    }

    const headerEl = document.querySelector('.site-header') as HTMLElement | null;
    const headerHeight = headerEl ? headerEl.getBoundingClientRect().height : 82;
    const anchor = scrollTop + headerHeight + 80;
    let matched: NavSection = 'home';
    for (const item of this.navItems) {
      const el = document.getElementById(item.id);
      if (el && el.offsetTop <= anchor) {
        matched = item.id;
      }
    }
    this.activeSection = matched;
  }

  private startCursorLoop(): void {
    this.ngZone.runOutsideAngular(() => {
      const tick = () => {
        this.cursorRingX += (this.targetX - this.cursorRingX) * 0.16;
        this.cursorRingY += (this.targetY - this.cursorRingY) * 0.16;

        const ringEl = document.getElementById('customCursorRing');
        const dotEl = document.getElementById('customCursorDot');
        if (ringEl && dotEl) {
          ringEl.style.transform = `translate3d(${this.cursorRingX}px, ${this.cursorRingY}px, 0) translate(-50%, -50%) scale(${this.cursorHover ? 1.6 : 1})`;
          dotEl.style.transform = `translate3d(${this.cursorDotX}px, ${this.cursorDotY}px, 0) translate(-50%, -50%) scale(${this.cursorHover ? 0.65 : 1})`;
        }

        this.rafId = requestAnimationFrame(tick);
      };
      this.rafId = requestAnimationFrame(tick);
    });
  }
}
