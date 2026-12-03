// =====================================================================
// Finds the line in a participant's file where a field starts, so that
// X-ray can say "my-bar.js, rad 19". The file is read as text every time
// it changes, so the number is right even after the participant has
// added lines above it.
//
// Plain JavaScript without JSX, so that the tests can run it in Node.
// =====================================================================

// Returns the line number (counted from 1) of the line that starts the
// field, for example `  specialOfTheDay: '',`. Returns null when the field
// is not in the file, or only in a comment.
export function findLine(source, field) {
  if (typeof source !== 'string') return null;
  const start = new RegExp(`^\\s*(['"]?)${field}\\1\\s*:`);
  const lines = source.replace(/\r\n/g, '\n').split('\n');
  let inBlockComment = false;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (inBlockComment) {
      if (line.includes('*/')) inBlockComment = false;
      continue;
    }
    if (/^\s*\/\*/.test(line) && !line.includes('*/')) {
      inBlockComment = true;
      continue;
    }
    if (start.test(line)) return i + 1;
  }
  return null;
}
