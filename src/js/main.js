import './ui/finfx.js';
import '../css/style.css';
import '../css/layout.css';
import '../css/dashboard.css';
import '../css/platform.css';
import '../css/analytics.css';
import '../css/automation.css';
import '../css/security.css';
import '../css/transactions.css';
import '../css/pricing.css';
import '../css/hover.css';
import '../css/responsive.css';
import '../css/spacing.css';
import {start} from './core/lifecycle.js';
import {buildDashboardTimeline} from './scroll/dashboard-timeline.js';
import {initReveals} from './animations/transitions.js';
import {initPricing} from './ui/pricing.js';
import {initNavigation} from './ui/navigation.js';
import {initModal} from './ui/modal.js';
import {initPlatformScenes} from './scene/platform-scenes.js';
import {initTransactions} from './ui/transactions.js';
import {initAutomation} from './ui/automation.js';
import {initSecurity} from './ui/security.js';
import {initHover,initMotion} from './ui/hover.js';
import {initAnalytics} from './scene/analytics-scene.js';

start();                 // CORE: renderer, loop, resize, cleanup
buildDashboardTimeline(); // SCROLL + CAM: pinned five-stage sequence (must run first so pin spacing is correct)
initPricing();            // UI: Pricing cards + billing toggle
initNavigation();
initModal();
initPlatformScenes();     // SCENE: Platform section cards (Connect / Understand / Predict)
initAnalytics();           // SCENE + UI: Analytics KPI tabs, 3D chart, pinned scroll stepping (before reveals so pin spacing is counted)
initSecurity();           // UI: Security layers (pinned scroll stepping; before reveals so pin spacing is counted)
initReveals();            // MOTION
initAutomation();         // UI: Automation pipeline (step track + live log)
initTransactions();       // UI: live transactions feed + summary rail
initHover();              // UI: mouse hover effects + card spotlight
initMotion();             // UI: magnetic buttons, card lean, parallax
