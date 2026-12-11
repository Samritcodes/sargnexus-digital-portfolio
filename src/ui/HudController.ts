import type { ProjectEntry, SiteConfig } from '../data/siteConfig';
import { bindScrambleTriggers, scrambleElement } from '../utils/scrambleText';
import type { ExperienceMode } from '../webgl/GalleryExperience';

interface HudControllerCallbacks {
  onGoToLanding: () => void;
  onExplorePortfolio: () => void;
  onGoToCorridor: () => void;
  onGoToCastle: () => void;
  onGoToFinale: () => void;
  onCloseProject: () => void;
  onEnterProject: (projectIndex?: number) => void;
  onPrevSlide: () => void;
  onNextSlide: () => void;
  onJumpToSlide: (slideIndex: number) => void;
  onPrevProject: () => void;
  onNextProject: () => void;
}

export class HudController {
  private readonly config: SiteConfig;
  private readonly callbacks: HudControllerCallbacks;

  private readonly preloader = document.getElementById('preloader')!;
  private readonly brandLink = document.getElementById('brand-link') as HTMLAnchorElement;
  private readonly brandLogo = document.getElementById('brand-logo') as HTMLImageElement;
  private readonly brandName = document.getElementById('brand-name') as HTMLElement;
  private readonly talkLink = document.getElementById('talk-link') as HTMLAnchorElement;
  private readonly menuToggle = document.getElementById('menu-toggle') as HTMLButtonElement;
  private readonly menuToggleLabel = document.getElementById('menu-toggle-label') as HTMLElement;
  private readonly menuBackdrop = document.getElementById('menu-backdrop') as HTMLElement;
  private readonly siteMenu = document.getElementById('site-menu') as HTMLElement;
  private readonly menuPrimaryList = document.getElementById('menu-primary-links') as HTMLUListElement;
  private readonly menuSocialList = document.getElementById('menu-social-links') as HTMLUListElement;
  private readonly closeProjectBtn = document.getElementById('close-project-btn') as HTMLButtonElement;

  private readonly landingHud = document.getElementById('landing-hud') as HTMLElement;
  private readonly landingEyebrow = document.getElementById('landing-eyebrow') as HTMLElement;
  private readonly landingTitle = document.getElementById('landing-title') as HTMLElement;
  private readonly landingSubtitle = document.getElementById('landing-subtitle') as HTMLElement;
  private readonly landingPillars = document.getElementById('landing-pillars') as HTMLElement;
  private readonly landingEnterBtn = document.getElementById('landing-enter-btn') as HTMLButtonElement;
  private readonly landingScrollHint = document.getElementById('landing-scroll-hint') as HTMLElement;

  private readonly projectHud = document.getElementById('project-hud') as HTMLElement;
  private readonly carouselHud = document.getElementById('carousel-hud') as HTMLElement;
  private readonly slidePrevBtn = document.getElementById('slide-prev') as HTMLButtonElement;
  private readonly slideNextBtn = document.getElementById('slide-next') as HTMLButtonElement;
  private readonly slideCurrentEl = document.getElementById('slide-current') as HTMLElement;
  private readonly slideTotalEl = document.getElementById('slide-total') as HTMLElement;
  private readonly projectTitleEl = document.getElementById('project-title') as HTMLElement;
  private readonly projectInfoEl = document.getElementById('project-info') as HTMLElement;
  private readonly projectRolesEl = document.getElementById('project-roles') as HTMLUListElement;
  private readonly slideRailPills = document.getElementById('slide-rail-pills') as HTMLElement;
  private readonly videoStagePlayer = document.getElementById('video-stage-player') as HTMLElement;
  private readonly videoStageLabel = document.getElementById('video-stage-label') as HTMLElement;
  private readonly videoStageOpen = document.getElementById('video-stage-open') as HTMLAnchorElement;
  private readonly videoStageLaunch = document.getElementById('video-stage-launch') as HTMLAnchorElement;
  private readonly videoStageIframe = document.getElementById('video-stage-iframe') as HTMLIFrameElement;
  private readonly posterStageViewer = document.getElementById('poster-stage-viewer') as HTMLElement;
  private readonly posterStageLabel = document.getElementById('poster-stage-label') as HTMLElement;
  private readonly posterStageExpand = document.getElementById('poster-stage-expand') as HTMLButtonElement;
  private readonly posterStageThumbBtn = document.getElementById('poster-stage-thumb-btn') as HTMLButtonElement;
  private readonly posterStageImg = document.getElementById('poster-stage-img') as HTMLImageElement;
  private readonly posterStageOpenBtn = document.getElementById('poster-stage-open-btn') as HTMLButtonElement;
  private readonly posterLightbox = document.getElementById('poster-lightbox') as HTMLElement;
  private readonly posterLbMeta = document.getElementById('poster-lightbox-meta') as HTMLElement;
  private readonly posterLbImg = document.getElementById('poster-lightbox-img') as HTMLImageElement;
  private readonly posterLbTitle = document.getElementById('poster-lightbox-title') as HTMLElement;
  private readonly posterLbSub = document.getElementById('poster-lightbox-sub') as HTMLElement;
  private readonly posterLbPrev = document.getElementById('poster-lb-prev') as HTMLButtonElement;
  private readonly posterLbNext = document.getElementById('poster-lb-next') as HTMLButtonElement;
  private readonly posterLbClose = document.getElementById('poster-lb-close') as HTMLButtonElement;

  private readonly carouselCounterEl = document.getElementById('carousel-counter') as HTMLElement;
  private readonly carouselTitleEl = document.getElementById('carousel-title') as HTMLElement;
  private readonly carouselHintEl = document.querySelector('.carousel-hud__hint') as HTMLElement;
  private readonly carouselPrevBtn = document.getElementById('carousel-prev-btn') as HTMLButtonElement;
  private readonly carouselNextBtn = document.getElementById('carousel-next-btn') as HTMLButtonElement;
  private readonly carouselEnterBtn = document.getElementById('carousel-enter-btn') as HTMLButtonElement;

  private readonly corridorHud = document.getElementById('corridor-hud') as HTMLElement;
  private readonly corridorEyebrow = document.getElementById('corridor-eyebrow') as HTMLElement;
  private readonly corridorHeadline = document.getElementById('corridor-headline') as HTMLElement;
  private readonly corridorBio = document.getElementById('corridor-bio') as HTMLElement;
  private readonly corridorBackBtn = document.getElementById('corridor-back-btn') as HTMLButtonElement;
  private readonly corridorNextBtn = document.getElementById('corridor-next-btn') as HTMLButtonElement;

  private readonly castleHud = document.getElementById('castle-hud') as HTMLElement;
  private readonly castleEyebrow = document.getElementById('castle-eyebrow') as HTMLElement;
  private readonly castleHeadline = document.getElementById('castle-headline') as HTMLElement;
  private readonly castleBio = document.getElementById('castle-bio') as HTMLElement;
  private readonly castleLearnBtn = document.getElementById('castle-learn-btn') as HTMLButtonElement;
  private readonly castleBackBtn = document.getElementById('castle-back-btn') as HTMLButtonElement;
  private readonly castleNextBtn = document.getElementById('castle-next-btn') as HTMLButtonElement;
  private readonly endingFactMeta = document.getElementById('ending-fact-meta') as HTMLElement;
  private readonly endingFactText = document.getElementById('ending-fact-text') as HTMLElement;
  private readonly endingFactTimer = document.getElementById('ending-fact-timer') as HTMLElement;
  private readonly endingFactNextBtn = document.getElementById('ending-fact-next') as HTMLButtonElement;

  private readonly finaleHud = document.getElementById('finale-hud') as HTMLElement;
  private readonly finaleHeadline = document.getElementById('finale-headline') as HTMLElement;
  private readonly finaleSubtext = document.getElementById('finale-subtext') as HTMLElement;
  private readonly finaleCtaBtn = document.getElementById('finale-cta-btn') as HTMLButtonElement;
  private readonly finaleSocials = document.getElementById('finale-socials') as HTMLUListElement;
  private readonly finalePrivacy = document.getElementById('finale-privacy') as HTMLAnchorElement;
  private readonly finaleCopyright = document.getElementById('finale-copyright') as HTMLElement;
  private readonly finaleYear = document.getElementById('finale-year') as HTMLElement;
  private readonly finaleBackBtn = document.getElementById('finale-back-btn') as HTMLButtonElement;

  private readonly stageRailFill = document.getElementById('stage-rail-fill') as HTMLElement;
  private readonly stageRailNodes = Array.from(
    document.querySelectorAll<HTMLButtonElement>('.stage-rail__node'),
  );

  private readonly infoModal = document.getElementById('info-modal') as HTMLElement;
  private readonly infoModalTitle = document.getElementById('info-modal-title') as HTMLElement;
  private readonly infoModalBody = document.getElementById('info-modal-body') as HTMLElement;
  private readonly infoModalClose = document.getElementById('info-modal-close') as HTMLButtonElement;
  private readonly pointerLightAura = document.getElementById('pointer-light-aura') as HTMLElement | null;

  private readonly footerPrivacy = document.getElementById('footer-privacy') as HTMLAnchorElement;
  private readonly footerCopyright = document.getElementById('footer-copyright') as HTMLElement;
  private readonly footerYear = document.getElementById('footer-year') as HTMLElement;

  private isMenuOpen = false;
  private activeMenuId = 'landing';
  private currentProject: ProjectEntry;
  private currentSlideIndex = 0;
  private currentMode: ExperienceMode = 'landing';
  private activeDriveFileId = '';
  private factOffset = 0;
  private factIntervalId = 0;
  private tiltTargetX = 0;
  private tiltTargetY = 0;
  private tiltX = 0;
  private tiltY = 0;
  private tiltRaf = 0;

  constructor(config: SiteConfig, callbacks: HudControllerCallbacks) {
    this.config = config;
    this.callbacks = callbacks;
    this.currentProject = config.projects[0];
    this.hydrateStaticConfig();
    this.buildMenu();
    this.bindEvents();
    bindScrambleTriggers(document);
    this.startTiltLoop();
  }

  private hydrateStaticConfig(): void {
    this.brandLogo.src = this.config.logoUrl;
    this.brandName.textContent = this.config.brandName;

    const talkLabelSpan = this.talkLink.querySelector('span[data-scramble-text]') as HTMLElement;
    if (talkLabelSpan) talkLabelSpan.textContent = this.config.talkLabel;
    const closeLabelSpan = this.closeProjectBtn.querySelector('span[data-scramble-text]') as HTMLElement;
    if (closeLabelSpan) closeLabelSpan.textContent = this.config.closeLabel;

    this.landingEyebrow.textContent = this.config.landing.eyebrow;
    this.landingTitle.textContent = this.config.landing.title;
    this.landingSubtitle.textContent = this.config.landing.subtitle;
    this.landingScrollHint.textContent = this.config.landing.scrollHint;
    const enterSpan = this.landingEnterBtn.querySelector('span[data-scramble-text]') as HTMLElement;
    if (enterSpan) enterSpan.textContent = this.config.landing.ctaLabel;

    this.landingPillars.innerHTML = '';
    this.config.landing.pillars.forEach((p) => {
      const card = document.createElement('div');
      card.className = 'landing-pillar';
      card.innerHTML = `
        <span class="landing-pillar__index">${p.index}</span>
        <span class="landing-pillar__title">${p.title}</span>
        <span class="landing-pillar__sub">${p.subtitle}</span>
      `;
      this.landingPillars.appendChild(card);
    });

    this.footerCopyright.textContent = this.config.copyright;
    this.footerYear.textContent = this.config.year;

    this.corridorEyebrow.textContent = this.config.ending.eyebrow;
    this.corridorHeadline.textContent = this.config.ending.headline;
    this.corridorBio.textContent = this.config.ending.bio;

    this.castleEyebrow.textContent = this.config.castle.eyebrow;
    this.castleHeadline.textContent = this.config.castle.headline;
    this.castleBio.textContent = this.config.castle.body;

    this.finaleHeadline.textContent = this.config.finale.headline;
    this.finaleSubtext.textContent = this.config.finale.subtext;
    this.finaleCopyright.textContent = this.config.copyright;
    this.finaleYear.textContent = this.config.year;

    this.finaleSocials.innerHTML = '';
    this.config.socialLinks.forEach((social) => {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = social.href;
      if (!social.href.startsWith('mailto:')) {
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
      }
      a.innerHTML = `<span style="opacity:0.55" aria-hidden="true">&gt;</span><span data-scramble-text>${social.label.toUpperCase()}</span>`;
      li.appendChild(a);
      this.finaleSocials.appendChild(li);
    });

    this.refreshHourlyFact(false);
    this.factIntervalId = window.setInterval(() => this.refreshHourlyFact(false), 30000);
  }

  private getHourlyFactIndex(): number {
    const facts = this.config.ending.funFacts;
    const currentHourSlot = Math.floor(Date.now() / (1000 * 60 * 60));
    return (currentHourSlot + this.factOffset) % facts.length;
  }

  private refreshHourlyFact(scramble = false): void {
    const facts = this.config.ending.funFacts;
    const idx = this.getHourlyFactIndex();
    const num = String(idx + 1).padStart(2, '0');
    const total = String(facts.length).padStart(2, '0');

    const now = new Date();
    const minsLeft = 60 - now.getMinutes();
    this.endingFactMeta.textContent = `HOURLY FACT // ${num} OF ${total}`;
    this.endingFactTimer.textContent =
      this.factOffset === 0
        ? `AUTO-ROTATES EVERY HOUR · NEXT FACT IN ${minsLeft}M`
        : `PREVIEW MODE · HOURLY CYCLE ACTIVE (${minsLeft}M TO NEXT)`;

    if (scramble) {
      scrambleElement(this.endingFactText, facts[idx], 320);
    } else {
      this.endingFactText.textContent = facts[idx];
    }
  }

  private buildMenu(): void {
    this.menuPrimaryList.innerHTML = '';
    this.config.menuItems.forEach((item) => {
      const li = document.createElement('li');
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `site-menu__item-link${item.id === this.activeMenuId ? ' is--active' : ''}`;
      btn.dataset.menuAction = item.action;
      btn.innerHTML = `<span>${item.label}</span><span>${item.index}</span>`;
      btn.addEventListener('click', () => this.handleMenuAction(item.action, item.id));
      li.appendChild(btn);
      this.menuPrimaryList.appendChild(li);
    });

    this.menuSocialList.innerHTML = '';
    this.config.socialLinks.forEach((social) => {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.className = 'site-menu__social-link';
      a.href = social.href;
      if (!social.href.startsWith('mailto:')) {
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
      }
      a.innerHTML = `<span class="site-menu__social-arrow" aria-hidden="true">&gt;</span><span data-scramble-text>${social.label}</span>`;
      li.appendChild(a);
      this.menuSocialList.appendChild(li);
    });
  }

  private bindEvents(): void {
    this.menuToggle.addEventListener('click', () => this.toggleMenu());
    this.menuBackdrop.addEventListener('click', () => this.toggleMenu(false));
    this.siteMenu.addEventListener('click', (e) => {
      if (e.target === this.siteMenu) this.toggleMenu(false);
    });
    this.landingEnterBtn.addEventListener('click', () => this.callbacks.onExplorePortfolio());
    this.closeProjectBtn.addEventListener('click', () => this.callbacks.onCloseProject());
    this.carouselEnterBtn.addEventListener('click', () => this.callbacks.onEnterProject());
    this.slidePrevBtn.addEventListener('click', () => this.callbacks.onPrevSlide());
    this.slideNextBtn.addEventListener('click', () => this.callbacks.onNextSlide());
    this.carouselPrevBtn.addEventListener('click', () => this.callbacks.onPrevProject());
    this.carouselNextBtn.addEventListener('click', () => this.callbacks.onNextProject());

    this.corridorBackBtn.addEventListener('click', () => this.callbacks.onExplorePortfolio());
    this.corridorNextBtn.addEventListener('click', () => this.callbacks.onGoToCastle());

    this.castleLearnBtn.addEventListener('click', () => this.callbacks.onEnterProject(0));
    this.castleBackBtn.addEventListener('click', () => this.callbacks.onGoToCorridor());
    this.castleNextBtn.addEventListener('click', () => this.callbacks.onGoToFinale());
    this.endingFactNextBtn.addEventListener('click', () => {
      this.factOffset += 1;
      this.refreshHourlyFact(true);
    });

    this.finaleCtaBtn.addEventListener('click', () => this.openContactModal());
    this.finaleBackBtn.addEventListener('click', () => this.callbacks.onGoToCastle());
    this.finalePrivacy.addEventListener('click', (e) => {
      e.preventDefault();
      this.openPrivacyModal();
    });

    this.stageRailNodes.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.stageTarget;
        if (target === 'landing') this.callbacks.onGoToLanding();
        else if (target === 'carousel') this.callbacks.onExplorePortfolio();
        else if (target === 'corridor') this.callbacks.onGoToCorridor();
        else if (target === 'castle') this.callbacks.onGoToCastle();
        else if (target === 'finale') this.callbacks.onGoToFinale();
      });
    });

    this.brandLink.addEventListener('click', (e) => {
      e.preventDefault();
      this.toggleMenu(false);
      this.callbacks.onGoToLanding();
    });

    this.talkLink.addEventListener('click', (e) => {
      e.preventDefault();
      this.openContactModal();
    });

    this.footerPrivacy.addEventListener('click', (e) => {
      e.preventDefault();
      this.toggleMenu(false);
      this.openPrivacyModal();
    });

    this.infoModalClose.addEventListener('click', () => this.closeModal());
    this.infoModal.addEventListener('click', (e) => {
      if (e.target === this.infoModal) this.closeModal();
    });

    this.posterStageExpand.addEventListener('click', () => this.openPosterLightbox());
    this.posterStageThumbBtn.addEventListener('click', () => this.openPosterLightbox());
    this.posterStageOpenBtn.addEventListener('click', () => this.openPosterLightbox());
    this.posterLbClose.addEventListener('click', () => this.closePosterLightbox());
    this.posterLbPrev.addEventListener('click', () => this.callbacks.onPrevSlide());
    this.posterLbNext.addEventListener('click', () => this.callbacks.onNextSlide());
    this.posterLightbox.addEventListener('click', (e) => {
      if (e.target === this.posterLightbox) this.closePosterLightbox();
    });

    window.addEventListener('pointermove', (e) => {
      this.tiltTargetX = (e.clientX / window.innerWidth) * 2 - 1;
      this.tiltTargetY = (e.clientY / window.innerHeight) * 2 - 1;
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (!this.posterLightbox.hidden) {
          this.closePosterLightbox();
        } else if (!this.infoModal.hidden) {
          this.closeModal();
        } else if (this.isMenuOpen) {
          this.toggleMenu(false);
        }
      }
    });
  }

  private startTiltLoop(): void {
    const step = () => {
      this.tiltRaf = requestAnimationFrame(step);
      this.tiltX += (this.tiltTargetX - this.tiltX) * 0.08;
      this.tiltY += (this.tiltTargetY - this.tiltY) * 0.08;

      const rotY = this.tiltX * 4.2;
      const rotX = -this.tiltY * 3.0;
      const shiftX = -this.tiltX * 8;
      const shiftY = -this.tiltY * 5;

      this.projectHud.style.transform = `translate3d(${shiftX.toFixed(2)}px, ${shiftY.toFixed(2)}px, 0) rotateX(${rotX.toFixed(3)}deg) rotateY(${rotY.toFixed(3)}deg)`;

      if (this.pointerLightAura) {
        const px = (this.tiltX * 0.5 + 0.5) * 100;
        const py = (this.tiltY * 0.5 + 0.5) * 100;
        this.pointerLightAura.style.setProperty('--mx', `${px.toFixed(2)}%`);
        this.pointerLightAura.style.setProperty('--my', `${py.toFixed(2)}%`);
      }
    };
    this.tiltRaf = requestAnimationFrame(step);
  }

  private handleMenuAction(action: string, id: string): void {
    this.activeMenuId = id;
    this.menuPrimaryList.querySelectorAll('.site-menu__item-link').forEach((node) => {
      node.classList.toggle('is--active', (node as HTMLElement).dataset.menuAction === action);
    });

    this.toggleMenu(false);

    if (action === 'landing') {
      this.callbacks.onGoToLanding();
    } else if (action === 'carousel') {
      this.callbacks.onExplorePortfolio();
    } else if (action === 'corridor') {
      this.callbacks.onGoToCorridor();
    } else if (action === 'castle') {
      this.callbacks.onGoToCastle();
    } else if (action === 'finale') {
      this.callbacks.onGoToFinale();
    } else if (action.startsWith('page-')) {
      const idx = Number(action.replace('page-', ''));
      this.callbacks.onEnterProject(Number.isFinite(idx) ? idx : 0);
    }
  }

  private openContactModal(): void {
    this.infoModalTitle.textContent = 'CONNECT WITH SARGNEXUS DIGITAL';
    this.infoModalBody.innerHTML = `
      <div>EMAIL: <a href="mailto:${this.config.email}">${this.config.email}</a> · PHONE: <a href="tel:${this.config.phone.replace(/\s+/g, '')}">${this.config.phone}</a></div>
      <form id="inquiry-form" class="inquiry-form">
        <div class="inquiry-chips" role="group" aria-label="Services">
          <button type="button" class="inquiry-chip is--selected">SOCIAL MEDIA</button>
          <button type="button" class="inquiry-chip">WEB DEV</button>
          <button type="button" class="inquiry-chip">META &amp; GOOGLE ADS</button>
          <button type="button" class="inquiry-chip">BRANDING &amp; VIDEO</button>
          <button type="button" class="inquiry-chip">SEO</button>
        </div>
        <input type="text" id="inq-name" class="inquiry-input" placeholder="YOUR NAME / BRAND" required />
        <input type="email" id="inq-email" class="inquiry-input" placeholder="YOUR EMAIL" required />
        <textarea id="inq-msg" rows="2" class="inquiry-input" placeholder="PROJECT GOAL OR CAMPAIGN BRIEF"></textarea>
        <div class="inquiry-actions">
          <button type="submit" class="inquiry-submit">&gt; SEND BRIEF &lt;</button>
          <div class="inquiry-alt-links">
            <a href="https://wa.me/918917237415" target="_blank" rel="noopener noreferrer">&gt; WHATSAPP</a>
            <button type="button" id="inq-copy-email" class="ending-fact__next">COPY EMAIL</button>
          </div>
        </div>
        <div id="inq-status" style="color:#11ff00;font-weight:700;display:none;"></div>
      </form>
    `;

    this.infoModalBody.querySelectorAll<HTMLButtonElement>('.inquiry-chip').forEach((chip) => {
      chip.addEventListener('click', () => chip.classList.toggle('is--selected'));
    });

    const copyBtn = document.getElementById('inq-copy-email');
    copyBtn?.addEventListener('click', () => {
      navigator.clipboard?.writeText(this.config.email).catch(() => {});
      copyBtn.textContent = 'COPIED!';
      window.setTimeout(() => {
        copyBtn.textContent = 'COPY EMAIL';
      }, 1500);
    });

    const form = document.getElementById('inquiry-form') as HTMLFormElement | null;
    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = (document.getElementById('inq-name') as HTMLInputElement).value.trim();
      const status = document.getElementById('inq-status');
      if (status) {
        status.style.display = 'block';
        status.textContent = `BRIEF RECEIVED FOR ${name.toUpperCase() || 'YOUR BRAND'} // OUR TEAM RESPONDS WITHIN 24HRS.`;
      }
      form.reset();
    });

    this.infoModal.hidden = false;
  }

  public updateTimelineProgress(progress: number): void {
    const pct = Math.min(100, Math.max(0, (progress / 4.2) * 100));
    this.stageRailFill.style.height = `${pct.toFixed(1)}%`;

    const activeTarget =
      progress < 0.35
        ? 'landing'
        : progress < 2.25
          ? 'carousel'
          : progress < 2.95
            ? 'corridor'
            : progress < 3.78
              ? 'castle'
              : 'finale';

    this.stageRailNodes.forEach((node) => {
      node.classList.toggle('is--active', node.dataset.stageTarget === activeTarget);
    });
  }

  private openPrivacyModal(): void {
    this.infoModalTitle.textContent = 'PRIVACY POLICY';
    this.infoModalBody.innerHTML = `SARGNEXUS DIGITAL (SARGNEXUS PRIVATE LIMITED) — THIS PORTFOLIO EXPERIENCE RUNS CLIENT-SIDE WITH ZERO THIRD-PARTY TRACKING COOKIES.`;
    this.infoModal.hidden = false;
  }

  private closeModal(): void {
    this.infoModal.hidden = true;
  }

  public toggleMenu(force?: boolean): void {
    const next = typeof force === 'boolean' ? force : !this.isMenuOpen;
    if (next === this.isMenuOpen) return;

    this.isMenuOpen = next;
    document.body.classList.toggle('is--menu-open', next);
    this.siteMenu.hidden = !next;
    this.menuToggle.setAttribute('aria-expanded', String(next));

    const label = next ? 'CLOSE - X' : 'MENU';
    this.menuToggleLabel.dataset.scrambleOriginal = label;
    scrambleElement(this.menuToggleLabel, label, 300);
  }

  public updateProject(project: ProjectEntry): void {
    this.currentProject = project;
    this.projectTitleEl.textContent = project.title;
    this.projectInfoEl.textContent = project.info;
    this.carouselTitleEl.textContent = project.title;

    this.buildSlidePills(project);
    this.syncVideoStagePlayer();

    const projIdx = this.config.projects.findIndex((p) => p.slug === project.slug);
    const total = this.config.projects.length;
    if (projIdx >= 0) {
      const totalStr = String(total).padStart(2, '0');
      this.carouselCounterEl.textContent = `${String(projIdx + 1).padStart(2, '0')} / ${totalStr}`;
      this.carouselPrevBtn.disabled = projIdx === 0;
      this.carouselNextBtn.disabled = projIdx === total - 1;
      this.carouselHintEl.textContent =
        projIdx === total - 1
          ? 'SCROLL DOWN FOR ROBOTIC CORRIDOR & INFINITE CASTLE'
          : `SCROLL OR CLICK CARD TO EXPLORE (${totalStr} PAGES)`;
    }

    this.projectRolesEl.innerHTML = '';
    project.roles.forEach((role) => {
      const li = document.createElement('li');
      li.textContent = role;
      this.projectRolesEl.appendChild(li);
    });

    scrambleElement(this.projectTitleEl, project.title, 420);
  }

  public updateSlideCounter(slideIndex: number, totalSlides: number): void {
    this.currentSlideIndex = slideIndex;
    const currentFormatted = String(slideIndex + 1).padStart(2, '0');
    const totalFormatted = String(totalSlides).padStart(2, '0');
    this.slideTotalEl.textContent = totalFormatted;
    scrambleElement(this.slideCurrentEl, currentFormatted, 220);

    const isCircular = totalSlides > 4;
    this.slidePrevBtn.disabled = !isCircular && slideIndex <= 0;
    this.slideNextBtn.disabled = !isCircular && slideIndex >= totalSlides - 1;

    this.slideRailPills.querySelectorAll<HTMLButtonElement>('.slide-pills__btn').forEach((btn, idx) => {
      btn.classList.toggle('is--active', idx === slideIndex);
    });
    this.syncVideoStagePlayer();
  }

  private buildSlidePills(project: ProjectEntry): void {
    if (project.slides.length <= 4) {
      this.slideRailPills.hidden = true;
      this.slideRailPills.innerHTML = '';
      return;
    }

    this.slideRailPills.hidden = false;
    this.slideRailPills.innerHTML = '';
    project.slides.forEach((slide, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `slide-pills__btn${idx === this.currentSlideIndex ? ' is--active' : ''}`;
      btn.textContent = slide.driveFileId
        ? `V${String(idx - 1).padStart(2, '0')}`
        : slide.posterUrl
          ? `POSTER ${String(idx + 1).padStart(2, '0')}`
          : `BRIEF ${String(idx + 1).padStart(2, '0')}`;
      btn.title = slide.headline;
      btn.addEventListener('click', () => this.callbacks.onJumpToSlide(idx));
      this.slideRailPills.appendChild(btn);
    });
  }

  private syncVideoStagePlayer(): void {
    const activeSlide = this.currentProject?.slides[this.currentSlideIndex];
    const showVideo =
      this.currentMode === 'project' &&
      Boolean(activeSlide?.driveFileId && activeSlide?.driveViewUrl);

    if (!showVideo || !activeSlide?.driveFileId || !activeSlide.driveViewUrl) {
      this.videoStagePlayer.hidden = true;
      if (this.activeDriveFileId) {
        this.activeDriveFileId = '';
        this.videoStageIframe.src = 'about:blank';
      }
    } else {
      this.videoStagePlayer.hidden = false;
      this.videoStageLabel.textContent = `${activeSlide.badge ?? 'VIDEO'} · ${activeSlide.videoFileName ?? 'CLIENT REEL'}`;
      this.videoStageOpen.href = activeSlide.driveViewUrl;
      this.videoStageLaunch.href = activeSlide.driveViewUrl;

      if (this.activeDriveFileId !== activeSlide.driveFileId) {
        this.activeDriveFileId = activeSlide.driveFileId;
        this.videoStageIframe.src = `https://drive.google.com/file/d/${activeSlide.driveFileId}/preview?autoplay=1`;
      }
    }

    const showPoster = this.currentMode === 'project' && Boolean(activeSlide?.posterUrl);
    if (!showPoster || !activeSlide?.posterUrl) {
      this.posterStageViewer.hidden = true;
      if (this.currentMode !== 'project') this.closePosterLightbox();
    } else {
      this.posterStageViewer.hidden = false;
      this.posterStageLabel.textContent = `${activeSlide.badge ?? 'POSTER'} · PURESPACE STUDIO`;
      this.posterStageImg.src = activeSlide.posterUrl;
      this.posterStageImg.alt = activeSlide.headline;
      if (!this.posterLightbox.hidden) {
        this.syncLightboxSlide(activeSlide);
      }
    }
  }

  private syncLightboxSlide(slide: ProjectEntry['slides'][number]): void {
    if (!slide.posterUrl) return;
    this.posterLbMeta.textContent = `${slide.badge ?? slide.sectionCode} · ${slide.headline}`;
    this.posterLbImg.src = slide.posterUrl;
    this.posterLbImg.alt = slide.headline;
    this.posterLbTitle.textContent = slide.headline;
    this.posterLbSub.textContent = slide.subheadline;
  }

  public openPosterLightbox(): void {
    const activeSlide = this.currentProject?.slides[this.currentSlideIndex];
    if (!activeSlide?.posterUrl) return;
    this.syncLightboxSlide(activeSlide);
    this.posterLightbox.hidden = false;
    document.body.classList.add('is--lightbox-open');
  }

  public closePosterLightbox(): void {
    this.posterLightbox.hidden = true;
    document.body.classList.remove('is--lightbox-open');
  }

  public updateMode(mode: ExperienceMode): void {
    this.currentMode = mode;
    document.body.classList.toggle('is--landing', mode === 'landing');
    document.body.classList.toggle('is--carousel', mode === 'carousel');
    document.body.classList.toggle('is--project', mode === 'project');
    document.body.classList.toggle('is--corridor', mode === 'corridor');
    document.body.classList.toggle('is--castle', mode === 'castle');
    document.body.classList.toggle('is--finale', mode === 'finale');
    document.body.classList.toggle('is--transition', mode === 'transition');

    this.landingHud.setAttribute('aria-hidden', String(mode !== 'landing'));
    this.projectHud.setAttribute('aria-hidden', String(mode !== 'project'));
    this.carouselHud.setAttribute('aria-hidden', String(mode !== 'carousel'));
    this.corridorHud.setAttribute('aria-hidden', String(mode !== 'corridor'));
    this.castleHud.setAttribute('aria-hidden', String(mode !== 'castle'));
    this.finaleHud.setAttribute('aria-hidden', String(mode !== 'finale'));

    this.syncVideoStagePlayer();

    if (mode === 'castle') {
      this.refreshHourlyFact(false);
    }
  }

  public hidePreloader(): void {
    window.setTimeout(() => {
      this.preloader.classList.add('is--hidden');
      document.body.classList.remove('is--loading');
    }, 450);
  }

  public dispose(): void {
    cancelAnimationFrame(this.tiltRaf);
    window.clearInterval(this.factIntervalId);
  }
}
