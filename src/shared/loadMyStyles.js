// =====================================================================
// Loads every CSS file the participant puts in src/my/, in any folder.
// It is imported after the app in main.jsx, so these rules come last
// and win over the guides' own styles.
// =====================================================================

import.meta.glob('../my/**/*.css', { eager: true });
