import './styles/main.css';
import { SITE_CONFIG } from './data/siteConfig';
import { HudController } from './ui/HudController';
import { GalleryExperience } from './webgl/GalleryExperience';

function bootstrap(): void {
  const canvas = document.getElementById('webgl-canvas') as HTMLCanvasElement | null;
  if (!canvas) return;

  let experience: GalleryExperience;

  const hud = new HudController(SITE_CONFIG, {
    onGoToLanding: () => {
      experience.setMode('landing');
    },
    onExplorePortfolio: () => {
      experience.setMode('carousel');
    },
    onGoToCorridor: () => {
      experience.setMode('corridor');
    },
    onGoToCastle: () => {
      experience.setMode('castle');
    },
    onGoToFinale: () => {
      experience.setMode('finale');
    },
    onCloseProject: () => {
      experience.setMode('carousel');
    },
    onEnterProject: (projectIndex?: number) => {
      experience.enterProject(projectIndex);
    },
    onPrevSlide: () => {
      experience.stepSlide(-1);
    },
    onNextSlide: () => {
      experience.stepSlide(1);
    },
    onJumpToSlide: (slideIndex: number) => {
      experience.jumpToSlide(slideIndex);
    },
    onPrevProject: () => {
      experience.stepCarousel(-1);
    },
    onNextProject: () => {
      experience.stepCarousel(1);
    },
  });

  const initialProject = SITE_CONFIG.projects[0];
  hud.updateProject(initialProject);
  hud.updateSlideCounter(0, initialProject.slides.length);

  experience = new GalleryExperience({
    canvas,
    projects: SITE_CONFIG.projects,
    logoUrl: SITE_CONFIG.logoUrl,
    initialMode: 'landing',
    onSlideChange: (slideIndex, totalSlides) => {
      hud.updateSlideCounter(slideIndex, totalSlides);
    },
    onModeChange: (mode) => {
      hud.updateMode(mode);
    },
    onActiveProjectChange: (project) => {
      hud.updateProject(project);
    },
    onTimelineChange: (progress) => {
      hud.updateTimelineProgress(progress);
    },
    onOpenPoster: () => {
      hud.openPosterLightbox();
    },
    onReady: () => {
      hud.hidePreloader();
    },
  });

  window.addEventListener('beforeunload', () => {
    hud.dispose();
    experience.dispose();
  });
}

bootstrap();
