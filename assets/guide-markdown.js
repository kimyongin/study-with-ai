const GuideMarkdown = (() => {
function parseGuideFrontMatter(source) {
  const match = source.match(/^---\s*\n([\s\S]*?)\n---\s*\n?/);
  if (!match) return {metadata: {}, body: source};
  const metadata = {};
  let activeMap = '';
  for (const line of match[1].split('\n')) {
    const mapItem = line.match(/^\s{2,}([^:\s]+):\s*(.*?)\s*$/);
    if (mapItem && activeMap) {
      metadata[activeMap][mapItem[1]] = mapItem[2];
      continue;
    }
    const item = line.match(/^([\w-]+):\s*(.*?)\s*$/);
    if (!item) continue;
    const [, rawKey, rawValue] = item;
    const key = rawKey.replace(/-([a-z])/g, (_, letter) => letter.toUpperCase());
    if (!rawValue) {
      metadata[key] = {};
      activeMap = key;
    } else {
      activeMap = '';
      try { metadata[key] = JSON.parse(rawValue); }
      catch { metadata[key] = rawValue; }
    }
  }
  return {metadata, body: source.slice(match[0].length)};
}

function scanMarkdown(source) {
  const rows = [];
  const fences = [];
  let open = null;
  for (const [index, line] of source.split('\n').entries()) {
    const marker = line.match(/^\s*(`{3,}|~{3,})\s*([\w-]*)\s*$/);
    rows.push({line, inFence: Boolean(open || marker)});
    if (!open && marker) {
      open = {marker: marker[1], language: marker[2], line: index + 1, lines: []};
    } else if (open && marker && !marker[2]
        && marker[1][0] === open.marker[0] && marker[1].length >= open.marker.length) {
      fences.push({...open, closed: true});
      open = null;
    } else if (open) {
      open.lines.push(line);
    }
  }
  if (open) fences.push({...open, closed: false});
  return {rows, fences};
}

function splitMarkdownHeadings(source, level) {
  const heading = new RegExp('^' + '#'.repeat(level) + ' (.+?)\\s*#*\\s*$');
  const sections = [];
  const preamble = [];
  let current = null;
  for (const {line, inFence} of scanMarkdown(source).rows) {
    const match = !inFence && line.match(heading);
    if (match) {
      current = {title: match[1].trim(), lines: []};
      sections.push(current);
    } else {
      (current ? current.lines : preamble).push(line);
    }
  }
  return {
    preamble: preamble.join('\n').trim(),
    sections: sections.map(section => ({title: section.title, body: section.lines.join('\n').trim()})),
  };
}

function markdownFences(source, language) {
  return scanMarkdown(source).fences
    .filter(fence => fence.closed && fence.marker[0] === '`' && fence.language === language)
    .map(fence => fence.lines.join('\n').trim());
}

function markdownParagraphs(source) {
  return source.replace(/```[\s\S]*?```/g, '').split(/\n\s*\n/).map(part => part.trim()).filter(Boolean)
    .filter(part => !/^```/.test(part) && !/^#{1,6} /.test(part))
    .map(part => part.split('\n').map(line => line.trim()).join(' '));
}

function markdownBlocks(source) {
  const parts = source.replace(/```[\s\S]*?```/g, '').split(/\n\s*\n/).map(part => part.trim()).filter(Boolean);
  return parts.filter(part => !/^```/.test(part) && !/^#{1,6} /.test(part)).map(part => {
    const rows = part.split('\n').map(line => line.trim());
    const divider = rows[1] || '';
    const isTable = rows.length > 1 && /^\|?\s*:?-{3,}:?\s*(?:\|\s*:?-{3,}:?\s*)+\|?$/.test(divider);
    if (!isTable) return {type: 'paragraph', text: rows.join(' ')};
    const cells = line => {
      const trimmed = line.replace(/^\s*\|/, '').replace(/\|\s*$/, '');
      const result = [];
      let cell = '';
      let escaped = false;
      for (const character of trimmed) {
        if (character === '|' && !escaped) { result.push(cell.trim()); cell = ''; }
        else { cell += character; escaped = character === '\\' && !escaped; if (character !== '\\') escaped = false; }
      }
      result.push(cell.trim());
      return result;
    };
    return {type: 'table', headers: cells(rows[0]), rows: rows.slice(2).map(cells)};
  });
}

function markdownBullets(source) {
  const items = [];
  for (const line of source.split('\n')) {
    const item = line.match(/^\s*[-*+]\s+(.+?)\s*$/);
    if (item) items.push(item[1]);
    else if (items.length && /^\s{2,}\S/.test(line)) items[items.length - 1] += ' ' + line.trim();
  }
  return items;
}

function markdownPromptItems(source, report) {
  const lines = source.split('\n');
  const content = lines.flatMap((line, index) => line.trim() ? [{line, index}] : []);
  const items = [];
  for (let index = 0; index < content.length; index += 2) {
    const number = index / 2 + 1;
    const entry = content[index];
    const next = content[index + 1];
    const prefix = number + '. ';
    const prompt = entry.line.slice(prefix.length).trim();
    const indent = ' '.repeat(prefix.length);
    const purpose = next?.line.match(new RegExp('^' + indent + '\\((\\S.*)\\)\\s*$'));
    if (!entry.line.startsWith(prefix) || !/^\S/.test(entry.line.slice(prefix.length))) {
      report('expected numbered prompt ' + number);
    }
    if (!purpose || next.index <= entry.index + 1) {
      report('prompt ' + number + ' needs a blank line and an indented parenthesized purpose');
    }
    items.push({prompt, purpose: purpose?.[1] || ''});
  }
  if (items.length < 2) report('### 프롬프트 requires at least two prompts');
  return items;
}

function parseGuideOutline(body) {
  const lines = body.split('\n');
  const groups = [];
  const errors = [];
  const chapterFiles = [];
  let inToc = false;
  let group = -1;
  let intro = '';
  let hasIntro = false;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (/^# 목차\s*$/.test(line)) { inToc = true; continue; }
    if (/^## 시작 화면\s*$/.test(line)) {
      hasIntro = inToc;
      inToc = false;
      intro = lines.slice(i + 1).join('\n').trim();
      break;
    }
    if (inToc && /^## /.test(line)) {
      groups.push(line.slice(3).trim());
      group++;
      continue;
    }
    if (inToc && line.trim()) {
      const link = line.match(/^\s*-\s+\[[^\]]+\]\((chapters\/[^/#)]+\.md)\)\s*$/);
      if (link && group >= 0) chapterFiles.push({path: link[1], group});
      else errors.push('line ' + (i + 1) + ': expected a chapter link under a TOC group');
    }
  }
  return {groups, chapterFiles, intro, hasIntro, errors};
}


function parseChapter(source) {
  const {metadata, body} = parseGuideFrontMatter(source);
  const top = splitMarkdownHeadings(body, 2);
  const title = top.preamble.split('\n').map(line => line.match(/^# (.+)$/)?.[1]).find(Boolean);
  const errors = [];
  if (!title) errors.push('Missing chapter H1');
  const allowed = {
    개념: ['주의할 점', '참고 자료'],
    실습하기: ['목표', '프롬프트', '시작하기 전에', '안내', '직접 확인하기', '지침 카드'],
    이해하기: ['목표', '프롬프트'],
  };
  if (top.sections.map(section => section.title).join('|') !== Object.keys(allowed).join('|')) {
    errors.push('Expected H2 sections in order: 개념, 실습하기, 이해하기');
  }
  const sections = Object.fromEntries(top.sections.map(section => [section.title, section.body]));
  for (const [name, content] of [['', top.preamble], ...top.sections.map(section => [section.title, section.body])]) {
    for (const fence of scanMarkdown(content).fences) {
      if (!fence.closed) errors.push((name || 'Chapter') + ': unclosed code fence');
      if (name !== '개념' || fence.marker[0] !== '`' || !['mermaid', 'svg', 'html-figure'].includes(fence.language)) {
        errors.push((name || 'Chapter') + ': use mermaid, svg or html-figure backtick fences in ## 개념');
      }
    }
  }
  const details = {};
  for (const name of Object.keys(allowed)) {
    const parsed = splitMarkdownHeadings(sections[name] || '', 3);
    const headings = parsed.sections.map(section => section.title);
    for (const [index, heading] of headings.entries()) {
      if (!allowed[name].includes(heading) || headings.indexOf(heading) !== index) {
        errors.push(name + ': unsupported or repeated heading ' + heading);
      }
    }
    details[name] = Object.fromEntries(parsed.sections.map(section => [section.title, section.body]));
  }
  const practiceDetails = details['실습하기'];
  const understandingDetails = details['이해하기'];
  function promptsFor(name, fields) {
    for (const heading of ['목표', '시작하기 전에', '직접 확인하기']) {
      if ((heading === '목표' || heading in fields) && !markdownBullets(fields[heading] || '').length) {
        errors.push(name + ': nonempty bullet list required in ### ' + heading);
      }
    }
    return markdownPromptItems(fields['프롬프트'] || '', message => errors.push(name + ': ' + message));
  }
  const practiceItems = promptsFor('실습하기', practiceDetails);
  const understandingItems = promptsFor('이해하기', understandingDetails);
  const cards = splitMarkdownHeadings(practiceDetails['지침 카드'] || '', 4);
  const target = metadata.instructionPrompt;
  if ('지침 카드' in practiceDetails) {
    if (!cards.sections.length || cards.sections.some(card => !markdownParagraphs(card.body).length)) {
      errors.push('지침 카드 requires #### headings with content');
    }
    if (!Number.isInteger(target) || target < 2 || target > practiceItems.length) {
      errors.push('instruction-prompt must name a practice prompt from 2 to ' + practiceItems.length);
    }
  } else if (target !== undefined) {
    errors.push('instruction-prompt requires ### 지침 카드');
  }
  return {metadata, title, sections, concept: splitMarkdownHeadings(sections['개념'] || '', 3),
    conceptDetails: details['개념'], practiceDetails, understandingDetails,
    practiceItems, understandingItems, cards, errors};
}

return {parseGuideFrontMatter, parseGuideOutline, parseChapter, markdownParagraphs, markdownBlocks, markdownBullets, markdownFences};
})();

if (typeof module !== 'undefined' && module.exports) module.exports = GuideMarkdown;
