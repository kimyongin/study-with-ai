const fs = require('node:fs');
const {parseGuideFrontMatter, parseGuideOutline, parseChapter} = require('../assets/guide-markdown.js');

const paths = JSON.parse(fs.readFileSync(0, 'utf8'));
const documents = Object.fromEntries(paths.map(path => {
  const source = fs.readFileSync(path, 'utf8');
  const {metadata, body} = parseGuideFrontMatter(source);
  if (path.endsWith('/guide.md')) {
    const {chapterFiles, hasIntro, errors} = parseGuideOutline(body);
    return [path, {metadata, chapterFiles, hasIntro, errors}];
  }
  const chapter = parseChapter(source);
  return [path, {metadata, errors: chapter.errors}];
}));
process.stdout.write(JSON.stringify(documents));
