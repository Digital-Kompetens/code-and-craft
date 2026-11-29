// =====================================================================
// The Git and GitHub guide. Everything this guide needs lives in this
// folder: worlds, themes, styles, pictures and components.
// The app shell reads id, name and View from here.
// =====================================================================

import './themes/index.css';
import './styles/base.css';
import GuideView from './components/GuideView.jsx';

export default {
  id: 'github-guide',
  name: 'GitHub-guiden',
  View: GuideView,
};
