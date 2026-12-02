// =====================================================================
// The Git and GitHub guide. Everything this guide needs lives in this
// folder: worlds, themes, styles, pictures and components.
// The app shell reads id, name and View from here.
// =====================================================================

import './themes/index.css';
import './styles/base.css';
import './styles/missions-panel-themes.css';
import './styles/topbar.css';
// Heading fonts for the missions panel in each world, bundled with the app.
import '@fontsource/chakra-petch/600.css';
import '@fontsource/alegreya/700.css';
import '@fontsource/familjen-grotesk/600.css';
import GuideView from './components/GuideView.jsx';

export default {
  id: 'github-guide',
  name: 'GitHub-guiden',
  View: GuideView,
};
