import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import {
  AD_MARQUEE_ITEMS,
  ALL_PROJECTS,
  CONTACT_OPTIONS,
  CORE_EXPERTISE,
  EDUCATION_DATA,
  ENDORSEMENTS_DATA,
  ENGINEERING_PILLARS,
  EXPERIENCE_DATA,
  PROFILE_DATA,
  TECH_STACK_TILES
} from '../data/portfolio.data';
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
} from '../models/portfolio.models';

@Injectable({
  providedIn: 'root'
})
export class PortfolioService {
  private endorsements: EndorsementItem[] = [...ENDORSEMENTS_DATA];
  private selectedTechIdSubject = new BehaviorSubject<string | null>(null);
  readonly selectedTechId$ = this.selectedTechIdSubject.asObservable();

  selectTechSkill(id: string): void {
    this.selectedTechIdSubject.next(id);
  }

  getProfile(): ProfileSummary {
    return PROFILE_DATA;
  }

  getAdMarqueeItems(): string[] {
    return AD_MARQUEE_ITEMS;
  }

  getPillars(): EngineeringPillar[] {
    return ENGINEERING_PILLARS;
  }

  getEducation(): EducationCredential {
    return EDUCATION_DATA;
  }

  getCoreExpertise(): string[] {
    return CORE_EXPERTISE;
  }

  getExperience(): ExperienceItem[] {
    return EXPERIENCE_DATA;
  }

  getAllProjects(category: ProjectCategory = 'all'): ProjectCaseStudy[] {
    if (category === 'all') {
      return ALL_PROJECTS;
    }
    return ALL_PROJECTS.filter((p) => p.categories.includes(category));
  }

  getFeaturedProjects(category: ProjectCategory = 'all'): ProjectCaseStudy[] {
    return this.getAllProjects(category).filter((p) => p.featured);
  }

  getAdditionalProjects(category: ProjectCategory = 'all'): ProjectCaseStudy[] {
    return this.getAllProjects(category).filter((p) => !p.featured);
  }

  getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
    return ALL_PROJECTS.find((p) => p.slug === slug);
  }

  getAdjacentProjects(slug: string): { prev?: ProjectCaseStudy; next?: ProjectCaseStudy } {
    const idx = ALL_PROJECTS.findIndex((p) => p.slug === slug);
    if (idx === -1) return {};
    return {
      prev: idx > 0 ? ALL_PROJECTS[idx - 1] : ALL_PROJECTS[ALL_PROJECTS.length - 1],
      next: idx < ALL_PROJECTS.length - 1 ? ALL_PROJECTS[idx + 1] : ALL_PROJECTS[0]
    };
  }

  getTechStack(category: TechCategory = 'all'): TechSkillTile[] {
    if (category === 'all') {
      return TECH_STACK_TILES;
    }
    return TECH_STACK_TILES.filter((t) => t.category === category);
  }

  getEndorsements(): EndorsementItem[] {
    return this.endorsements;
  }

  addEndorsement(author: string, role: string, quote: string): EndorsementItem {
    const cleanName = author.trim();
    const parts = cleanName.split(/\s+/).filter(Boolean);
    const initials = parts.length >= 2
      ? `${parts[0][0]}${parts[1][0]}`.toUpperCase()
      : cleanName.slice(0, 2).toUpperCase();
    const created: EndorsementItem = {
      id: `user-${Date.now()}`,
      author: cleanName,
      role: role.trim() || 'Client / Visitor Feedback',
      company: 'Submitted via Portfolio',
      initials,
      highlight: 'Visitor Comment',
      quote: quote.trim()
    };
    this.endorsements = [created, ...this.endorsements];
    return created;
  }

  getContactOptions(): ContactOptions {
    return CONTACT_OPTIONS;
  }
}
