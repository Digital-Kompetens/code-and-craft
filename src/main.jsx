// Starts React and puts the app into <div id="root"> in index.html.
// You rarely need to change this file.

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
// Imported after the app, so the participant's own CSS wins.
import './shared/loadMyStyles.js';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
