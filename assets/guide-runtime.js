const $ = selector => document.querySelector(selector);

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

function splitMarkdownHeadings(source, level) {
  const heading = new RegExp('^' + '#'.repeat(level) + ' (.+?)\\s*#*\\s*$');
  const sections = [];
  let current = null;
  let fence = '';
  const preamble = [];
  for (const line of source.split('\n')) {
    const fenceMatch = line.match(/^\s*(`{3,}|~{3,})/);
    if (fenceMatch) {
      if (!fence) fence = fenceMatch[1][0];
      else if (fence === fenceMatch[1][0]) fence = '';
      (current ? current.lines : preamble).push(line);
      continue;
    }
    const match = !fence && line.match(heading);
    if (match) {
      current = {title: match[1].trim(), lines: []};
      sections.push(current);
    } else {
      (current ? current.lines : preamble).push(line);
    }
  }
  return {preamble: preamble.join('\n').trim(), sections: sections.map(section => ({title: section.title, body: section.lines.join('\n').trim()}))};
}

function markdownFences(source, language) {
  const output = [];
  const lines = source.split('\n');
  for (let i = 0; i < lines.length; i++) {
    const start = lines[i].match(/^\s*`{3,}\s*([\w-]+)\s*$/);
    if (!start || start[1] !== language) continue;
    const body = [];
    for (i++; i < lines.length && !/^\s*`{3,}\s*$/.test(lines[i]); i++) body.push(lines[i]);
    output.push(body.join('\n').trim());
  }
  return output;
}

function markdownParagraphs(source) {
  return source.replace(/```[\s\S]*?```/g, '').split(/\n\s*\n/).map(part => part.trim()).filter(Boolean)
    .filter(part => !/^```/.test(part) && !/^#{1,6} /.test(part))
    .map(part => part.split('\n').map(line => line.trim()).join(' '));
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

function markdownPromptItems(source) {
  const items = [];
  const lines = source.split('\n');
  for (let i = 0; i < lines.length; i++) {
    const item = lines[i].match(/^\s*\d+\.\s+(.+?)\s*$/);
    if (!item) continue;
    let prompt = item[1];
    let purpose = '';
    while (i + 1 < lines.length && /^\s{3,}\S/.test(lines[i + 1]) && !/^\s{3,}\(/.test(lines[i + 1])) prompt += ' ' + lines[++i].trim();
    while (i + 1 < lines.length && !lines[i + 1].trim()) i++;
    const purposeLine = lines[i + 1]?.match(/^\s{3,}\((.*)\)\s*$/);
    if (purposeLine) {
      purpose = purposeLine[1];
      i++;
      while (i + 1 < lines.length && /^\s{4,}\S/.test(lines[i + 1])) purpose += ' ' + lines[++i].trim();
    }
    items.push({prompt, purpose});
  }
  return items;
}

function parseChapterMarkdown(source, group, conceptFigure, lessonDiagrams) {
  const {metadata, body} = parseGuideFrontMatter(source);
  const top = splitMarkdownHeadings(body, 2);
  const title = top.preamble.split('\n').map(line => line.match(/^# (.+)$/)?.[1]).find(Boolean) || metadata.title || '';
  const sections = Object.fromEntries(top.sections.map(section => [section.title, section.body]));
  const concept = splitMarkdownHeadings(sections['개념'] || '', 3);
  const conceptDetails = Object.fromEntries(concept.sections.map(section => [section.title, section.body]));
  const practice = splitMarkdownHeadings(sections['실습하기'] || '', 3);
  const practiceDetails = Object.fromEntries(practice.sections.map(section => [section.title, section.body]));
  const understanding = splitMarkdownHeadings(sections['이해하기'] || '', 3);
  const understandingDetails = Object.fromEntries(understanding.sections.map(section => [section.title, section.body]));
  const practiceItems = markdownPromptItems(practiceDetails['프롬프트'] || '');
  const understandingItems = markdownPromptItems(understandingDetails['프롬프트'] || '');
  const chapter = {
    group,
    anchor: metadata.anchor,
    title,
    concept: markdownParagraphs(concept.preamble),
    mis: markdownParagraphs(conceptDetails['주의할 점'] || '').map(value => value.replace(/^>\s*/, '')).join(' '),
    learningGoal: practiceItems[0]?.prompt || '',
    task: practiceItems[1]?.prompt || '',
    practiceFollowUps: practiceItems.slice(2).map(item => item.prompt),
    practicePurposes: practiceItems.map(item => item.purpose),
    practiceNote: markdownParagraphs(practiceDetails['안내'] || '')[0] || '',
    practiceGoals: markdownBullets(practiceDetails['목표'] || ''),
    preparation: markdownBullets(practiceDetails['시작하기 전에'] || ''),
    completionChecks: markdownBullets(practiceDetails['직접 확인하기'] || ''),
    understandingGoals: markdownBullets(understandingDetails['목표'] || ''),
    prompts: understandingItems.map(item => ['', item.prompt]),
    understandingPurposes: understandingItems.map(item => item.purpose),
    instructionCards: [],
    instructionStep: 0,
  };
  const cards = splitMarkdownHeadings(practiceDetails['지침 카드'] || '', 4);
  chapter.instructionCards = cards.sections.map(section => ({title: section.title, paragraphs: markdownParagraphs(section.body)}));
  const sources = markdownBullets(conceptDetails['참고 자료'] || '');
  chapter.sources = sources.map(source => {
    const match = source.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    return match ? [match[1], match[2]] : [source, ''];
  });
  conceptFigure.push(markdownFences(sections['개념'] || '', 'html-figure').join('\n'));
  lessonDiagrams[chapter.anchor] = markdownFences(sections['개념'] || '', 'mermaid');
  return chapter;
}

async function loadGuideMarkdown(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Guide data request failed (${response.status}).`);
  const {metadata, body} = parseGuideFrontMatter(await response.text());
  const lines = body.split('\n');
  const groups = [];
  const chapterFiles = [];
  let inToc = false;
  let group = -1;
  let intro = '';
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (/^# 목차\s*$/.test(line)) { inToc = true; continue; }
    if (/^## 시작 화면\s*$/.test(line)) {
      inToc = false;
      intro = lines.slice(i + 1).join('\n').trim();
      break;
    }
    if (inToc && /^## /.test(line)) {
      groups.push(line.slice(3).trim());
      group++;
      continue;
    }
    if (inToc) {
      const link = line.match(/^\s*-\s+\[[^\]]+\]\(([^)]+\.md)\)\s*$/);
      if (link) chapterFiles.push({path: link[1], group});
    }
  }
  const parsed = await Promise.all(chapterFiles.map(async entry => {
    const chapterResponse = await fetch(new URL(entry.path, url));
    if (!chapterResponse.ok) throw new Error(`Chapter data request failed (${entry.path}).`);
    const figures = [];
    const diagrams = {};
    const chapter = parseChapterMarkdown(await chapterResponse.text(), entry.group, figures, diagrams);
    return {chapter, figure: figures[0] || '', diagrams};
  }));
  const chapters = parsed.map(item => item.chapter);
  const conceptFigures = parsed.map(item => item.figure);
  const lessonDiagrams = {};
  for (const item of parsed) Object.assign(lessonDiagrams, item.diagrams);
  return {
    ...metadata,
    guideTitle: metadata.guideTitle || metadata.title,
    groups,
    chapters,
    conceptFigures,
    lessonDiagrams,
    introHtml: markdownFences(intro, 'html-figure')[0] || '',
    movedChapters: metadata.redirects || {},
  };
}

const script = document.currentScript;
(async function loadGuide() {
  const guideUrl = script?.dataset.guide;
  if (!guideUrl) throw new Error('Guide data path is missing.');
  const guide = await loadGuideMarkdown(new URL(guideUrl, document.baseURI));
  mountGuideShell(guide);
  const groups = guide.groups || [];
  const chapters = guide.chapters || [];
  const conceptFigures = guide.conceptFigures || [];
  const lessonDiagrams = guide.lessonDiagrams || {};
  const lessonFigureAlternatives = guide.lessonFigureAlternatives || {};
  const guideId = guide.id || 'guide';
  document.title = `${guide.title || guide.guideTitle} — ${guide.siteTitle || 'AI와 함께 배우는 가이드'}`;
  const brandTitle = document.querySelector('#guideBrandTitle');
  const brandSubtitle = document.querySelector('#guideBrandSubtitle');
  const guideFooter = document.querySelector('#guideFooter');
  if (brandTitle) brandTitle.textContent = guide.sidebarTitle || guide.guideTitle || guide.title || '';
  if (brandSubtitle) brandSubtitle.textContent = guide.sidebarSubtitle || '';
  if (guideFooter) guideFooter.textContent = guide.sidebarFooter || '';
  const guideDescription = document.querySelector('meta[name=description]');
  if (guideDescription && guide.description) guideDescription.content = guide.description;

  function mountGuideShell(config) {
    const root = document.querySelector('#guide-app');
    if (!root) throw new Error('Guide root element is missing.');
    root.innerHTML = `<div class="shell">
      <aside class="sidebar" id="sidebar">
        <button id="sidebarDismiss" class="lnb-button sidebar-dismiss" type="button" aria-label="학습 목차 닫기" title="목차 접기" aria-expanded="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M9 4v16"/><path class="icon-expand" d="m12.5 9 3 3-3 3"/><path class="icon-collapse" d="m16 9-3 3 3 3"/></svg>
        </button>
        <div class="brand"><span class="brandmark" aria-hidden="true">&lt;/&gt;</span><span><span id="guideBrandTitle"></span><br><small id="guideBrandSubtitle"></small></span></div>
        <div class="chapter-search"><label for="chapterSearch">장 내용 검색</label><input id="chapterSearch" type="search" placeholder="단어를 입력하세요" autocomplete="off"><p id="searchStatus" aria-live="polite"></p></div>
        <nav class="nav" id="nav" aria-label="학습 목차"></nav>
        <div class="sidebarfoot" id="guideFooter"></div>
      </aside>
      <div class="overlay" id="overlay"></div>
      <main id="main"><header class="lesson-titlebar"><button id="menu" class="lnb-button" type="button" aria-expanded="false" aria-controls="sidebar" aria-label="목차 열기" title="목차 열기">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M9 4v16"/><path class="icon-expand" d="m12.5 9 3 3-3 3"/><path class="icon-collapse" d="m16 9-3 3 3 3"/></svg>
      </button><h1 id="lessonTitle"></h1></header><div id="lessonBody"></div></main>
    </div>
    <div id="toast" class="toast" role="status" hidden></div>
    <dialog class="diagram-viewer" id="diagramViewer" aria-labelledby="diagramViewerTitle"><header class="diagram-viewer-bar"><h2 id="diagramViewerTitle">다이어그램</h2><form method="dialog"><button class="diagram-close" autofocus>닫기</button></form></header><div class="diagram-viewer-content" id="diagramViewerContent"></div></dialog>
    <dialog class="manual-copy" id="manualCopy" aria-labelledby="manualCopyTitle"><h2 id="manualCopyTitle">직접 복사하기</h2><p>아래 내용을 선택해 복사하세요.</p><textarea id="manualCopyText" aria-label="복사할 내용" readonly></textarea><form method="dialog"><button class="diagram-close">닫기</button></form></dialog>`;
    const title = root.querySelector('#guideBrandTitle');
    const subtitle = root.querySelector('#guideBrandSubtitle');
    const footer = root.querySelector('#guideFooter');
    if (title) title.textContent = config.sidebarTitle || config.guideTitle || config.title || '';
    if (subtitle) subtitle.textContent = config.sidebarSubtitle || '';
    if (footer) footer.textContent = config.sidebarFooter || '';
  }
function searchableText(value){if(typeof value==='string')return value;if(Array.isArray(value))return value.map(searchableText).join(' ');if(value&&typeof value==='object')return Object.values(value).map(searchableText).join(' ');return ''}
const chapterSearchIndex=chapters.map((chapter,index)=>[searchableText(chapter),typeof conceptFigures!=='undefined'?searchableText(conceptFigures[index]):'',typeof lessonDiagrams!=='undefined'?searchableText(lessonDiagrams[chapter.anchor]):''].join(' ').toLocaleLowerCase());
function searchChapters(){const query=$('#chapterSearch').value.trim().toLocaleLowerCase();let matches=0;document.querySelectorAll('#nav a[data-index]').forEach(link=>{const index=Number(link.dataset.index);const match=query!==''&&index>=0&&chapterSearchIndex[index].includes(query);link.classList.toggle('search-match',match);if(match)matches++});$('#searchStatus').textContent=query?(matches?matches+'개 장에서 찾았습니다.':'일치하는 장이 없습니다.') : ''}

function flow(s){return '<div class="flow">'+s.split(/(\s*[→↔+]\s*)/).map(t=>/[→↔+]/.test(t)?'<span class="arrow">'+esc(t.trim())+'</span>':'<span class="node">'+esc(t.trim())+'</span>').join('')+'</div>'}

function render(){
 const anchor = location.hash.slice(1);
 const movedChapters = guide.movedChapters || {};
 current=chapters.findIndex(c=>c.anchor===(movedChapters[anchor] || anchor));
 updateNav();let html;
 if(current===-1){
  html=guide.introHtml || '';
 }else{
  const c=chapters[current];
  const concepts = '<div class="concept-story">'+lessonParagraphs(c.concept)+'</div>'+
    (c.instructionCards ? renderInstructionCards(c.instructionCards) : '')+
    conceptFigures[current]+(c.mis?'<div class="mis"><strong>주의할 점</strong>'+esc(c.mis)+'</div>':'');
  const questions = renderLessonGoals('목표', c.understandingGoals)+
    '<h3 class="lesson-subheading">프롬프트</h3>'+
    renderLessonRequests(c.prompts.map(([, text], index) => ({
      label: '프롬프트 '+(index+1)+' 복사',
      text,
      purpose: c.understandingPurposes[index],
    })), true);
  const practiceGoals = renderLessonGoals('목표', c.practiceGoals);
  const preparation = c.preparation?.length
    ? renderLessonGoals('시작하기 전에', c.preparation)
    : '';
  const completionChecks = c.completionChecks?.length
    ? renderLessonGoals('직접 확인하기', c.completionChecks, 'completion-checks')
    : '';

  html='<div class="lesson-reading">'+concepts+'</div>'+
  lessonStep(0, practiceGoals+preparation+'<h3 class="lesson-subheading">프롬프트</h3>'+renderPracticeRequests(c)+completionChecks)+
  (c.prompts.length ? lessonStep(1, questions) : '')+
  '<div class="footer"><button class="step" id="prev">← 이전 장</button><button class="step" id="next" '+(current===chapters.length-1?'disabled':'')+'>다음 장 →</button></div>';
 }
 $('#diagramViewer').close();
 $('#lessonBody').innerHTML=html;
 addDiagramControls($('#lessonBody'), lessonDiagrams[chapters[current]?.anchor]);
 if (current >= 0) renderLessonSequences(chapters[current].anchor);
 $('#lessonTitle').textContent=current===-1?'학습 안내':chapters[current].title;window.scrollTo(0,0);const active=$('#nav a.active');if(active)active.scrollIntoView({block:'nearest'});closeMenu()
}

const lessonStepNames = ['1. 실습하기', '2. 이해하기'];

function lessonStep(index, content, extraClass = '') {
  return '<section class="section lesson-step '+extraClass+'" aria-labelledby="lesson-step-'+index+'">'+
    '<h2 id="lesson-step-'+index+'">'+lessonStepNames[index]+'</h2>'+content+'</section>';
}

// Load the open-source renderer only on lessons that use a sequence diagram.
const sequenceTheme = {
  bg: '#ffffff',
  fg: '#233b34',
  line: '#719288',
  accent: '#26684f',
  muted: '#36554b',
  surface: '#edf6ef',
  border: '#abc8b8',
  font: 'system-ui',
  transparent: true,
};
let sequenceRenderer;
let nextDiagramId = 0;

function getSequenceRenderer() {
  if (!sequenceRenderer) {
    sequenceRenderer = import('https://cdn.jsdelivr.net/npm/beautiful-mermaid@1.1.3/+esm')
      .then(({renderMermaidSVG}) => renderMermaidSVG)
      .catch(error => {
        sequenceRenderer = undefined;
        throw error;
      });
  }
  return sequenceRenderer;
}

function prepareSequenceForDisplay(source) {
  // The renderer does not handle Mermaid's autonumber directive.
  let number = 0;
  return source
    .replace(/^([ \t]*)actor(?=\s)/gm, '$1participant')
    .replace(/^(\s*\w+\s*--?>>\s*\w+:\s*)(.+)$/gm,
      (_, prefix, label) => prefix+(++number)+'. '+label);
}

function styleSequence(svg, id, title) {
  const template = document.createElement('template');
  template.innerHTML = svg.replace(/\bseq-arrow(?:-open)?\b/g, marker => id+'-'+marker);
  const rendered = template.content.querySelector('svg');
  if (!rendered) throw new Error('The sequence renderer returned no SVG.');
  rendered.id = id;
  rendered.classList.add('sequence-svg', 'study-sequence');
  rendered.setAttribute('role', 'img');
  if (title) rendered.setAttribute('aria-label', title);
  // Use the site's fonts without importing a font or styling other SVGs.
  const style = rendered.querySelector('style');
  if (style) {
    style.textContent = style.textContent
      .replace(/^\s*@import[^\n]*\n/gm, '')
      .replace(/^\s*text\s*\{/gm, '#'+id+' text {')
      .replace(/^\s*svg\s*\{/gm, '#'+id+' {');
  }
  return rendered;
}

async function renderLessonSequences(anchor) {
  const sources = lessonDiagrams[anchor];
  if (!sources) return;
  const targets = [...document.querySelectorAll('#lessonBody .trace-block .sequence-scroll')];
  let renderSequence;
  try {
    renderSequence = await getSequenceRenderer();
  } catch (error) {
    console.warn('Sequence renderer unavailable. Showing the existing diagrams.', error);
    return;
  }
  for (const [index, target] of targets.entries()) {
    if (!target.isConnected || !sources[index]) continue;
    try {
      const title = target.closest('.trace-block')?.querySelector('.trace-title b')?.textContent;
      const svg = renderSequence(prepareSequenceForDisplay(sources[index]), sequenceTheme);
      target.replaceChildren(styleSequence(svg, 'lesson-sequence-'+(++nextDiagramId), title));
    } catch (error) {
      console.warn('Could not draw a sequence. Showing its existing diagram.', error);
    }
  }
}

function renderLessonGoals(title, goals, className = '') {
  return '<div class="lesson-goals '+className+'"><strong>'+esc(title)+'</strong><ul>'+
    goals.map(goal => '<li>'+esc(goal).replace(/`([^`]+)`/g, '<code>$1</code>')+'</li>').join('')+'</ul></div>';
}

function lessonParagraphs(paragraphs) {
  return paragraphs.map(paragraph => '<p>'+esc(paragraph)
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/`([^`]+)`/g, '<code>$1</code>')+'</p>').join('');
}

function renderInstructionCards(cards) {
  return '<div class="instruction-files">'+cards.map(({title, paragraphs}) =>
    '<section class="instruction-file"><h3><span class="instruction-file-icon" aria-hidden="true"></span>'+
    esc(title)+copyButton(title, instructionMarkdown(title, paragraphs))+'</h3><div class="concept-story">'+lessonParagraphs(paragraphs)+'</div></section>'
  ).join('')+'</div>';
}

function instructionMarkdown(title, paragraphs) {
  return '## '+title+'\n\n'+paragraphs.join('\n\n');
}

function practiceRequest(chapter, request, index) {
  const isFirstRequest = index === 0;
  const parts = [request, isFirstRequest ? chapter.practiceNote : '', chapter.practiceStepNotes?.[index], chapter.mis].filter(Boolean);
  if (index === (chapter.instructionStep ?? 0)) {
    for (const {title, paragraphs} of chapter.instructionCards || []) {
      parts.push(instructionMarkdown(title, paragraphs));
    }
  }
  return parts.join('\n\n');
}

function addDiagramControls(body, sequences = []) {
  let sequenceIndex = 0;
  const diagrams = body.querySelectorAll('.trace-block .sequence-scroll, figure.lesson-visual:not(.trace-figure)');
  for (const diagram of diagrams) {
    const card = diagram.closest('.trace-block');
    const title = (card?.querySelector('.trace-title b') ||
      diagram.querySelector('h3, figcaption'))?.textContent.trim() || '다이어그램';
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'message-copy diagram-expand';
    button.title = '전체 화면 보기';
    button.setAttribute('aria-label', title + ' 전체 화면 보기');
    button.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5"/></svg>';
    button.addEventListener('click', () => {
      const viewer = $('#diagramViewer');
      const content = $('#diagramViewerContent');
      const position = document.createComment('diagram position');
      diagram.replaceWith(position);
      content.append(diagram);
      $('#diagramViewerTitle').textContent = title;
      viewer.addEventListener('close', () => {
        if (position.isConnected) {
          position.replaceWith(diagram);
          button.focus({preventScroll: true});
        } else {
          diagram.remove();
        }
      }, {once: true});
      viewer.showModal();
      content.scrollTop = 0;
    });
    if (card) {
      const source = sequences[sequenceIndex++];
      if (source) {
        const markdown = '```mermaid\n'+source.trim()+'\n```';
        diagram.insertAdjacentHTML('beforebegin', copyButton(title+' 시퀀스', markdown, 'diagram-copy'));
      }
      diagram.before(button);
    } else {
      const frame = document.createElement('div');
      frame.className = 'diagram-frame';
      diagram.before(frame);
      frame.append(button, diagram);
    }
  }
}
function copyButton(label, copyText, extraClass = '') {
  return '<button type="button" class="message-copy'+(extraClass ? ' '+extraClass : '')+'" data-copy-message="'+esc(copyText)+'" aria-label="'+esc(label+' 복사')+'" title="복사"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg></button>';
}

function promptBubble(kind, message, title = '') {
  return '<div class="lesson-message"><div class="message-bubble">'+
    '<p class="message-text">'+esc(message)+'</p>'+
    copyButton(title || kind, message)+'</div></div>';
}

function renderLessonRequests(requests, numbered = false) {
  const tag = numbered ? 'ol' : 'ul';
  return '<'+tag+' class="lesson-requests" role="list">'+requests.map(({text, label, copyText = text, purpose}, index) => {
    const number = index+1;
    return '<li class="lesson-request'+(numbered ? ' numbered' : '')+'">'+
      (numbered ? '<span class="practice-number" aria-hidden="true">'+number+'.</span>' : '')+
      '<p class="message-text">'+esc(text)+'</p>'+
      copyButton(label, copyText)+
      (purpose ? '<p class="lesson-request-purpose">('+esc(purpose)+')</p>' : '')+'</li>'; 
  }).join('')+'</'+tag+'>';
}

function renderPracticeRequests(chapter) {
  const requests = [chapter.task, ...chapter.practiceFollowUps].map((text, index) => ({
    text,
    label: '프롬프트 '+(index+2)+' 복사',
    copyText: practiceRequest(chapter, text, index),
    purpose: chapter.practicePurposes[index+1],
  }));
  return renderLessonRequests([
    {text: chapter.learningGoal, label: '프롬프트 1 복사', purpose: chapter.practicePurposes[0]},
    ...requests,
  ], true);
}
function go(i){location.hash=chapterHash(i)}
const desktopViewport=window.matchMedia('(min-width: 821px)');
const lnbKey='guide-lnb-'+guideId+'-v1';let desktopCollapsed=false,mobileOpen=false;
try{desktopCollapsed=localStorage.getItem(lnbKey)==='closed'}catch{}
function syncMenu(){
 const desktop=desktopViewport.matches,open=desktop?!desktopCollapsed:mobileOpen;
 $('.shell').classList.toggle('lnb-collapsed',desktop&&desktopCollapsed);
 $('#sidebar').classList.toggle('open',!desktop&&mobileOpen);
 $('#overlay').classList.toggle('open',!desktop&&mobileOpen);
 $('#sidebar').setAttribute('aria-hidden',String(!open));$('#sidebar').inert=!open;
 $('#menu').hidden=open;
 $('.lesson-titlebar').classList.toggle('has-open-button',!open);
 $('#menu').setAttribute('aria-expanded',String(open));
}
function closeMenu(){mobileOpen=false;syncMenu()}
function toggleMenu(){
 if(desktopViewport.matches){desktopCollapsed=!desktopCollapsed;try{localStorage.setItem(lnbKey,desktopCollapsed?'closed':'open')}catch{}}
 else mobileOpen=!mobileOpen;
 syncMenu()
}
$('#menu').onclick=()=>{toggleMenu();if($('#menu').hidden)$('#sidebarDismiss').focus()};
$('#overlay').onclick=()=>{closeMenu();$('#menu').focus()};
$('#sidebarDismiss').onclick=()=>{if(desktopViewport.matches){if(!desktopCollapsed)toggleMenu()}else closeMenu();$('#menu').focus()};
desktopViewport.addEventListener('change',()=>{mobileOpen=false;syncMenu()});

let toastTimer;function toast(s){$('#toast').textContent=s;$('#toast').hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>{$('#toast').hidden=true},1800)}
async function copy(text) {
  if (!text) {
    toast('복사할 내용이 없습니다.');
    return false;
  }
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      toast('복사 됐습니다.');
      return true;
    }
  } catch {}

  const field = document.createElement('textarea');
  field.value = text;
  field.setAttribute('readonly', '');
  field.style.position = 'fixed';
  field.style.opacity = '0';
  document.body.append(field);
  field.select();
  let copied = false;
  try { copied = document.execCommand('copy'); } catch {}
  field.remove();
  if (copied) {
    toast('복사 됐습니다.');
    return true;
  }

  const value = $('#manualCopyText');
  value.value = text;
  $('#manualCopy').showModal();
  value.focus();
  value.select();
  return false;
}
$('#main').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if (b.hasAttribute('data-copy-message')) {
  copy(b.dataset.copyMessage);
} else if(b.id==='prev')go(current-1);else if(b.id==='next'&&current<chapters.length-1)go(current+1)});
window.addEventListener('hashchange',render);document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!desktopViewport.matches&&mobileOpen){closeMenu();$('#menu').focus()}});nav();$('#chapterSearch').addEventListener('input',searchChapters);render();
})().catch(error => {
  const main = document.querySelector('#main');
  if (main) main.innerHTML = '<section class="section"><h1>가이드를 불러오지 못했습니다</h1><p>페이지를 웹 서버에서 열고 다시 시도해 주세요.</p></section>';
  console.error(error);
});

