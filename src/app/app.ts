import {
  Component,
  ElementRef,
  OnDestroy,
  afterNextRender,
  computed,
  effect,
  inject,
  isDevMode,
  signal,
  viewChild,
} from '@angular/core';
import { Title } from '@angular/platform-browser';
import { certifications, education, experience, languages, profile, projects, skills, softSkills } from './data/profile';
import { ui } from './data/ui';
import { L, Lang, LangService } from './i18n';
import { RevealDirective } from './reveal.directive';

type SectionId = 'about' | 'projects' | 'skills' | 'experience' | 'contact';

interface ContactLink {
  label: L;
  value: string;
  href: string;
  icon: 'linkedin' | 'github' | 'cv';
}

/** Accent colours given in turn to the smaller project cards. */
const CARD_ACCENTS = ['var(--lilac)', 'var(--lime)', 'var(--cyan)', 'var(--orange)'];

@Component({
  selector: 'app-root',
  imports: [RevealDirective],
  templateUrl: './app.html',
  host: { '(window:scroll)': 'onScroll()', '(document:keydown.escape)': 'menuOpen.set(false)' },
})
export class App implements OnDestroy {
  private readonly i18n = inject(LangService);
  private readonly title = inject(Title);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private sectionObserver?: IntersectionObserver;
  private copiedTimer?: ReturnType<typeof setTimeout>;

  protected readonly profile = profile;
  protected readonly ui = ui;
  protected readonly skills = skills;
  protected readonly experience = experience;
  protected readonly education = education;
  protected readonly certifications = certifications;
  protected readonly languages = languages;
  protected readonly softSkills = softSkills;
  protected readonly featured = projects[0];
  protected readonly others = projects.slice(1);
  protected readonly accents = CARD_ACCENTS;
  protected readonly isDev = isDevMode();
  protected readonly year = new Date().getFullYear();
  protected readonly initials = profile.initials;

  /** Words scrolling in the two crossing bands under the hero. */
  protected readonly bandA = ['Java', 'Spring Boot', 'Angular', 'TypeScript', 'REST API', 'Microservices'];
  protected readonly bandB = ['MySQL', 'PostgreSQL', 'Docker', 'Spring Security', 'Git', 'Agile Scrum'];
  protected readonly ringText = 'JAVA ✦ SPRING BOOT ✦ ANGULAR ✦ FULL STACK ✦ ';

  protected readonly stats = [
    { value: String(projects.length), label: ui.stats.apps },
    { value: String(new Set(experience.map((x) => x.org)).size), label: ui.stats.companies },
    { value: String(languages.length), label: ui.stats.languages },
    { value: education[0]?.period.slice(-4) ?? '', label: ui.stats.degree },
  ].filter((s) => s.value);

  protected readonly lang = this.i18n.lang;
  protected readonly langs: Lang[] = ['fr', 'en'];
  protected readonly navItems: SectionId[] = ['about', 'projects', 'skills', 'experience', 'contact'];

  protected readonly menuOpen = signal(false);
  protected readonly scrolled = signal(false);
  protected readonly progress = signal(0);
  protected readonly copied = signal(false);
  protected readonly active = signal<SectionId | null>(null);
  protected readonly shotIndex = signal(0);
  protected readonly currentShot = computed(() => this.featured.shots[this.shotIndex()]);

  protected readonly links: ContactLink[] = buildLinks();

  private readonly lightbox = viewChild<ElementRef<HTMLDialogElement>>('lightbox');

  constructor() {
    effect(() => {
      this.title.setTitle(`${profile.name} · ${this.t(profile.role)}`);
    });

    afterNextRender(() => {
      this.onScroll();
      if (typeof IntersectionObserver === 'undefined') return;
      const sections = this.host.nativeElement.querySelectorAll<HTMLElement>('section[id]');
      this.sectionObserver = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (e.isIntersecting) this.active.set(e.target.id as SectionId);
          }
        },
        { rootMargin: '-45% 0px -50% 0px' },
      );
      sections.forEach((s) => this.sectionObserver!.observe(s));
    });
  }

  ngOnDestroy(): void {
    this.sectionObserver?.disconnect();
    clearTimeout(this.copiedTimer);
  }

  protected t(value: L | string): string {
    return this.i18n.t(value);
  }

  protected setLang(lang: Lang): void {
    this.i18n.set(lang);
  }

  protected toggleMenu(): void {
    this.menuOpen.update((v) => !v);
  }

  protected onScroll(): void {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    this.scrolled.set(window.scrollY > 8);
    this.progress.set(max > 0 ? Math.min(1, window.scrollY / max) : 0);
  }

  /** Moves the hero glow towards the pointer. */
  protected onHeroMove(event: PointerEvent): void {
    const el = event.currentTarget as HTMLElement;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${((event.clientX - r.left) / r.width) * 100}%`);
    el.style.setProperty('--my', `${((event.clientY - r.top) / r.height) * 100}%`);
  }

  /** Tilts the featured screenshot in 3D, following the pointer. */
  protected tilt(event: PointerEvent): void {
    if (event.pointerType !== 'mouse') return;
    const el = event.currentTarget as HTMLElement;
    const r = el.getBoundingClientRect();
    const x = (event.clientX - r.left) / r.width - 0.5;
    const y = (event.clientY - r.top) / r.height - 0.5;
    el.style.setProperty('--ry', `${x * 10}deg`);
    el.style.setProperty('--rx', `${-y * 8}deg`);
  }

  protected untilt(event: PointerEvent): void {
    const el = event.currentTarget as HTMLElement;
    el.style.setProperty('--ry', '0deg');
    el.style.setProperty('--rx', '0deg');
  }

  protected async copyEmail(): Promise<void> {
    try {
      await navigator.clipboard.writeText(profile.contact.email);
      this.copied.set(true);
      clearTimeout(this.copiedTimer);
      this.copiedTimer = setTimeout(() => this.copied.set(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.contact.email}`;
    }
  }

  protected pad(n: number): string {
    return String(n).padStart(2, '0');
  }

  protected showShot(i: number): void {
    this.shotIndex.set(i);
  }

  protected step(delta: number): void {
    const n = this.featured.shots.length;
    this.shotIndex.update((i) => (i + delta + n) % n);
  }

  protected openLightbox(): void {
    this.lightbox()?.nativeElement.showModal();
  }

  protected closeLightbox(): void {
    this.lightbox()?.nativeElement.close();
  }

  /** Closes the dialog when the click lands on the backdrop, not on the image. */
  protected onLightboxClick(event: MouseEvent): void {
    if (event.target === this.lightbox()?.nativeElement) this.closeLightbox();
  }

  protected onLightboxKey(event: KeyboardEvent): void {
    if (event.key === 'ArrowRight') this.step(1);
    if (event.key === 'ArrowLeft') this.step(-1);
  }
}

function buildLinks(): ContactLink[] {
  const c = profile.contact;
  const links: ContactLink[] = [];
  if (c.linkedin) links.push({ label: ui.contact.linkedin, value: pretty(c.linkedin), href: c.linkedin, icon: 'linkedin' });
  if (c.github) links.push({ label: ui.contact.github, value: pretty(c.github), href: c.github, icon: 'github' });
  return links;
}

function pretty(url: string): string {
  return url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
}
