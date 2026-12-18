import { AfterViewInit, ChangeDetectorRef, Component, HostListener, NgZone, OnDestroy, OnInit } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { animate, query, style, transition, trigger } from '@angular/animations';
import { Subscription } from 'rxjs';
import { filter } from 'rxjs/operators';
import { PortfolioService } from './core/services/portfolio.service';
import { ToastService } from './core/services/toast.service';
import { ProfileSummary } from './core/models/portfolio.models';

export type NavSection = 'home' | 'about' | 'skills' | 'experience' | 'projects' | 'testimonials' | 'contact';

@Component({
  selector: 'app-shell',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  animations: [
    trigger('routeAnimations', [
      transition('* <=> *', [
        query(
          ':enter',
          [
            style({ opacity: 0, transform: 'translateY(10px)' }),
            animate('300ms cubic-bezier(0.22, 1, 0.36, 1)', style({ opacity: 1, transform: 'translateY(0)' }))
          ],
          { optional: true }
        )
      ])
    ])
  ]
})
export class AppComponent implements OnInit, AfterViewInit, OnDestroy {
  profile: ProfileSummary;
  scrollPercent = 0;
  isScrolled = false;
  mobileMenuOpen = false;
  activeSection: NavSection = 'home';
  isProjectDetailRoute = false;
  routeState = 'initial';
  toastMessage: string | null = null;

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
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Tech Stack' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'testimonials', label: 'Feedback' },
    { id: 'contact', label: 'Contact' }
  ];

  private subs = new Subscription();
  private rafId?: number;
  private targetX = -100;
  private targetY = -100;

  constructor(
    private portfolioService: PortfolioService,
    private toastService: ToastService,
    private router: Router,
    private cdr: ChangeDetectorRef,
    private ngZone: NgZone
  ) {
    this.profile = this.portfolioService.getProfile();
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
        queueMicrotask(() => {
          this.routeState = url;
          this.updateScroll();
          this.cdr.markForCheck();
        });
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
    const interactive = target?.closest('a, button, input, select, textarea, .arch-card, .tech-tile, .portfolio-card, [role="button"]');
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
      this.router.navigate(['/'], { fragment: sectionId }).then(() => {
        setTimeout(() => this.scrollElementIntoView(sectionId), 160);
      });
      return;
    }

    this.scrollElementIntoView(sectionId);
  }

  toggleMobileMenu(): void {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }

  private scrollElementIntoView(sectionId: NavSection): void {
    if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  private updateScroll(): void {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    this.scrollPercent = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
    this.isScrolled = scrollTop > 18;

    if (this.isProjectDetailRoute) {
      this.activeSection = 'projects';
      return;
    }

    const anchor = scrollTop + 170;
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
