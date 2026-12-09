import { createRouter, createWebHistory } from 'vue-router';
import HomeView from '../views/HomeView.vue';
import AboutView from '../views/AboutView.vue';
import ProjectDetails from '../views/ProjectDetails.vue';
import TikTokWork from '../views/ProjectPages/TikTokWork.vue';
import AdaptiveMouse from '../views/ProjectPages/AdaptiveMouse.vue';
import NauticalPhrases from '../views/ProjectPages/NauticalPhrases.vue';
import ResearchLab from '../views/ProjectPages/ResearchLab.vue';
import BoozAllen from '../views/ProjectPages/BoozAllen.vue';
import EcoMaps from '../views/ProjectPages/EcoMaps.vue' ;
import GymMate from '../views/ProjectPages/GymMate.vue' ;
import Jokes from '../views/ProjectPages/Jokes.vue' ;
import AudioVisual from '../views/ProjectPages/AudioVisual.vue';
import SmartAquarium from '../views/ProjectPages/SmartAquarium.vue';
import LateralLeap from '../views/ProjectPages/LateralLeap.vue';
import HumiditySensor from '../views/ProjectPages/HumiditySensor.vue';
import DriveFree from '../views/ProjectPages/DriveFree.vue';
import BetaGrasp from '../views/ProjectPages/BetaGrasp.vue';
import CuriesJarvis from '../views/ProjectPages/CuriesJarvis.vue';
import SkilledVLA from '../views/ProjectPages/SkilledVLA.vue';
import CADSmith from '../views/ProjectPages/CADSmith.vue';
import RocketSmith from '../views/ProjectPages/RocketSmith.vue';
import SoftHydrofoil from '../views/ProjectPages/SoftHydrofoil.vue';
import WeldBeadTactile from '../views/ProjectPages/WeldBeadTactile.vue';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/about',
      name: 'about',
      component: AboutView,
    },
    // Explicitly define individual project pages first
    {
      path: '/projects/tiktok-work',
      name: 'tiktok-work',
      component: TikTokWork,
    },
    {
      path: '/projects/adaptive-mouse',
      name: 'adaptive-mouse',
      component: AdaptiveMouse,
    },
    {
      path: '/projects/nautical-phrases',
      name: 'nautical-phrases',
      component: NauticalPhrases,
    },
    {
      path: '/projects/research-lab',
      name: 'research-lab',
      component: ResearchLab,
    },
    {
      path: '/projects/booz-allen',
      name: 'booz-allen',
      component: BoozAllen,
    },
    {
      path: '/projects/eco-maps',
      name: 'eco-maps',
      component: EcoMaps,
    },
    {
      path: '/projects/gym-mate',
      name: 'gym-mate',
      component: GymMate,
    },
    {
      path: '/projects/jokes',
      name: 'jokes',
      component: Jokes,
    },
    {
      path: '/projects/audio',
      name: 'audio',
      component: AudioVisual,
    },
    {
      path: '/projects/smart-aquarium',
      name: 'smart-aquarium',
      component: SmartAquarium,
    },
    {
      path: '/projects/lateral-leap',
      name: 'lateral-leap',
      component: LateralLeap,
    },
    {
      path: '/projects/humidity-sensor',
      name: 'humidity-sensor',
      component: HumiditySensor,
    },
    {
      path: '/projects/drive-free',
      name: 'drive-free',
      component: DriveFree,
    },
    {
      path: '/projects/skilled-vla',
      name: 'skilled-vla',
      component: SkilledVLA,
    },
    {
      path: '/projects/betagrasp',
      name: 'betagrasp',
      component: BetaGrasp,
    },
    {
      path: '/projects/curies-jarvis',
      name: 'curies-jarvis',
      component: CuriesJarvis,
    },
    {
      path: '/projects/cadsmith',
      name: 'cadsmith',
      component: CADSmith,
    },
    {
      path: '/projects/rocketsmith',
      name: 'rocketsmith',
      component: RocketSmith,
    },
    {
      path: '/projects/soft-hydrofoil',
      name: 'soft-hydrofoil',
      component: SoftHydrofoil,
    },
    {
      path: '/projects/weld-bead-tactile',
      name: 'weld-bead-tactile',
      component: WeldBeadTactile,
    },
    // Old LEAP Hand page now lives on as BetaGrasp
    {
      path: '/projects/leap-hand',
      redirect: '/projects/betagrasp',
    },
    // Fallback dynamic route for other projects
    {
      path: '/projects/:id', 
      name: 'project-details',
      component: ProjectDetails,
      props: true, 
    },
  ],
  scrollBehavior(to, from, savedPosition) {
    // If we have a saved position (like when using browser back/forward), use it
    if (savedPosition) {
      return savedPosition;
    }
    // If we're going to the home page from a project page, don't scroll to top
    if (to.path === '/' && from.path.startsWith('/projects/')) {
      return false;
    }
    // For all other navigation, scroll to top
    return { top: 0 };
  },
});

router.afterEach((to) => {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') {
    return;
  }

  window.gtag('event', 'page_view', {
    page_title: document.title,
    page_location: window.location.href,
    page_path: to.fullPath,
  });
});

export default router;
