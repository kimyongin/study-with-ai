const {parseGuideFrontMatter, parseGuideOutline, parseChapter, markdownParagraphs, markdownBlocks,
  markdownBullets, markdownFences} = GuideMarkdown;

const $ = selector => document.querySelector(selector);
const esc = value => String(value).replace(/[&<>"']/g, character => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[character]));

function introInline(source) {
  return esc(source)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\[([^\]]+)\]\((#[\w-]+)\)/g, '<a href="$2">$1</a>');
}

function renderIntroMarkdown(source) {
  const lines = source.split('\n');
  const sections = [];
  let section = null;
  let paragraph = [];
  let list = [];
  let fence = '';
  let raw = [];
  let lead = '';
  const closeSection = () => {
    if (section) {
      flushParagraph(); flushList();
      sections.push(section.html+'</section>');
      section = null;
    }
  };
  const flushParagraph = () => {
    if (!paragraph.length) return;
    const text = introInline(paragraph.join(' ').trim());
    if (!lead && !section) lead = text;
    else (section || (section = {html:'<section class="section">'})).html += '<p class="concept">'+text+'</p>';
    paragraph = [];
  };
  const flushList = () => {
    if (!list.length) return;
    if (!section) section = {html:'<section class="section">'};
    section.html += '<ol class="intro-roadmap">'+list.map(item=>'<li>'+introInline(item)+'</li>').join('')+'</ol>';
    list = [];
  };
  for (let i=0;i<lines.length;i++) {
    const line=lines[i];
    const marker=line.match(/^\s*(`{3,})([\w-]+)?\s*$/);
    if (marker) {
      flushParagraph(); flushList();
      if (!fence) { fence=marker[1]; raw=[]; }
      else if (!marker[2] && marker[1].length>=fence.length) {
        if (!section) section={html:'<section class="section">'};
        section.html += raw.join('\n');
        fence=''; raw=[];
      } else raw.push(line);
      continue;
    }
    if (fence) { raw.push(line); continue; }
    const heading=line.match(/^###\s+(.+?)\s*#*$/);
    if (heading) {
      flushParagraph(); flushList(); closeSection();
      section={html:'<section class="section"><h2>'+introInline(heading[1])+'</h2>'};
      continue;
    }
    const item=line.match(/^\s*\d+\.\s+(.+)$/);
    if (item) { flushParagraph(); list.push(item[1]); continue; }
    if (!line.trim()) { flushParagraph(); flushList(); continue; }
    paragraph.push(line.trim());
  }
  flushParagraph(); flushList(); closeSection();
  return {lead, body:sections.join('')};
}

function renderLearningGuide() {
  const prompts = [
    ['궁금한 점', '이번 장에서 배운 내용을 쉬운 말로 설명해줘.'],
    ['해보고 싶은 일', '이번 장의 실습을 도와줘. 필요한 파일 위치와 확인 방법도 알려줘.'],
    ['설명이 어려울 때', '방금 나온 내용을 실습에서 본 예를 들어 다시 설명해줘.'],
    ['결과가 예상과 다를 때', '결과가 예상과 달라. 어디부터 확인하면 좋을지 설명해줘.'],
  ];
  return '<section class="section learning-guide"><h2>가이드를 따라 학습하는 방법</h2>'+
    '<ol class="learning-steps"><li><strong>1. 실습하기</strong><span>목표를 확인하고, 프롬프트를 하나씩 보내며 결과를 살펴봅니다.</span></li>'+
    '<li><strong>2. 이해하기</strong><span>실습에서 본 결과를 바탕으로 궁금한 점을 묻고, 배운 내용을 정리합니다.</span></li></ol>'+
    '<h3>AI에게 부탁하는 방법</h3><p class="concept">무엇을 알고 싶은지 또는 무엇을 해보고 싶은지 평소 말하듯 적어 보세요. 지금 상황과 기대하는 결과를 덧붙이면 더 알맞은 답을 받을 수 있습니다.</p>'+
    prompts.map(([label, text])=>'<div class="lesson-message"><div class="message-bubble"><p class="message-text">'+esc(text)+'</p>'+
      '<button type="button" class="message-copy" data-copy-message="'+esc(text)+'" aria-label="'+esc(label+' 복사')+'" title="복사"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg></button></div></div>').join('')+'</section>';
}

function mermaidMetadata(source) {
  const title = source.match(/^%%\s*title:\s*(.+)$/m)?.[1]?.trim() || '다이어그램';
  const description = source.match(/^%%\s*description:\s*(.+)$/m)?.[1]?.trim() || '';
  const diagram = source.replace(/^%%\s*(?:title|description):.*\n?/gm, '').trim();
  return {title, description, diagram};
}

function visualPlaceholder(type, index, title, description) {
  return '<figure class="guide-figure '+type+'-figure" data-'+type+'-index="'+index+'">'+
    '<h3>'+esc(title)+'</h3><div class="visual-output"></div>'+
    (description ? '<figcaption>'+esc(description)+'</figcaption>' : '')+'</figure>';
}

function parseChapterMarkdown(source, group, conceptFigure, lessonDiagrams) {
  const {metadata, title, sections, concept, conceptDetails, practiceDetails,
    understandingDetails, practiceItems, understandingItems, cards, errors} = parseChapter(source);
  if (errors.length) throw new Error(errors.join('; '));
  const chapter = {
    group,
    anchor: metadata.anchor,
    title,
    concept: markdownParagraphs(concept.preamble),
    conceptBlocks: markdownBlocks(concept.preamble),
    mis: markdownParagraphs(conceptDetails['주의할 점'] || '').map(value => value.replace(/^>\s*/, '')).join(' '),
    learningGoal: practiceItems[0]?.prompt || '',
    task: practiceItems[1]?.prompt || '',
    practiceFollowUps: practiceItems.slice(2).map(item => item.prompt),
    practicePurposes: practiceItems.map(item => item.purpose),
    practiceGoals: markdownBullets(practiceDetails['목표'] || ''),
    preparation: markdownBullets(practiceDetails['시작하기 전에'] || ''),
    completionChecks: markdownBullets(practiceDetails['직접 확인하기'] || ''),
    understandingGoals: markdownBullets(understandingDetails['목표'] || ''),
    prompts: understandingItems.map(item => ['', item.prompt]),
    understandingPurposes: understandingItems.map(item => item.purpose),
    instructionCards: [],
    instructionPrompt: Number(metadata.instructionPrompt),
  };
  chapter.instructionCards = cards.sections.map(section => ({title: section.title, paragraphs: markdownParagraphs(section.body)}));
  const sources = markdownBullets(conceptDetails['참고 자료'] || '');
  chapter.sources = sources.map(source => {
    const match = source.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    return match ? [match[1], match[2]] : [source, ''];
  });
  const conceptBody = sections['개념'] || '';
  const mermaidSources = markdownFences(conceptBody, 'mermaid');
  const svgSources = markdownFences(conceptBody, 'svg');
  const visualMarkup = mermaidSources.map((source, index) => {
    const {title, description} = mermaidMetadata(source);
    return visualPlaceholder('mermaid', index, title, description);
  }).join('');
  const svgMarkup = svgSources.map((source, index) => {
    const template = document.createElement('template');
    template.innerHTML = source.trim();
    const svg = template.content.querySelector('svg');
    const title = svg?.querySelector('title')?.textContent.trim() || 'SVG 그림';
    const description = svg?.querySelector('desc')?.textContent.trim() || '';
    return visualPlaceholder('svg', index, title, description);
  }).join('');
  conceptFigure.push(visualMarkup + svgMarkup + markdownFences(conceptBody, 'html-figure').join('\n'));
  lessonDiagrams[chapter.anchor] = mermaidSources;
  chapter.lessonSvgs = svgSources;
  return chapter;
}

async function loadGuideMarkdown(url) {
  const response = await fetch(url, {cache: "no-cache"});
  if (!response.ok) throw new Error(`Guide data request failed (${response.status}).`);
  const {metadata, body} = parseGuideFrontMatter(await response.text());
  const {groups, chapterFiles, intro, errors} = parseGuideOutline(body);
  if (errors.length) throw new Error(errors.join("; "));
  const parsed = await Promise.all(chapterFiles.map(async entry => {
    const chapterResponse = await fetch(new URL(entry.path, url), {cache: "no-cache"});
    if (!chapterResponse.ok) throw new Error(`Chapter data request failed (${entry.path}).`);
    const figures = [];
    const diagrams = {};
    const chapter = parseChapterMarkdown(await chapterResponse.text(), entry.group, figures, diagrams);
    return {chapter, figure: figures[0] || '', diagrams};
  }));
  const chapters = parsed.map(item => item.chapter);
  const conceptFigures = parsed.map(item => item.figure);
  const lessonDiagrams = {};
  const lessonSvgs = {};
  for (const item of parsed) {
    Object.assign(lessonDiagrams, item.diagrams);
    lessonSvgs[item.chapter.anchor] = item.chapter.lessonSvgs || [];
    delete item.chapter.lessonSvgs;
  }
  return {
    ...metadata,
    guideTitle: metadata.guideTitle || metadata.title,
    groups,
    chapters,
    conceptFigures,
    lessonDiagrams,
    lessonSvgs,
    ...(() => { const renderedIntro = renderIntroMarkdown(intro); return {introLead: renderedIntro.lead, introHtml: renderedIntro.body}; })(),
  };
}

function loadGuideStylesheet(guide, guideUrl) {
  if (!guide.stylesheet) return Promise.resolve();
  return new Promise((resolve, reject) => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = new URL(guide.stylesheet, guideUrl).href;
    link.dataset.guideStylesheet = guide.id || 'guide';
    link.onload = resolve;
    link.onerror = () => reject(new Error(`Guide stylesheet request failed (${guide.stylesheet}).`));
    document.head.append(link);
  });
}

const script = document.currentScript;
(async function loadGuide() {
  const guideIdParam = new URLSearchParams(location.search).get('guide') || '';
  if (!script?.hasAttribute('data-guide-entry') || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(guideIdParam)) {
    throw new Error('Guide ID is missing or invalid.');
  }
  const guideUrl = guideIdParam + '/guide.md';
  const guide = await loadGuideMarkdown(new URL(guideUrl, document.baseURI));
  await loadGuideStylesheet(guide, new URL(guideUrl, document.baseURI));
  mountGuideShell(guide);
  const groups = guide.groups || [];
  const chapters = guide.chapters || [];
  const conceptFigures = guide.conceptFigures || [];
  const lessonDiagrams = guide.lessonDiagrams || {};
  const lessonSvgs = guide.lessonSvgs || {};
  const guideId = guide.id || 'guide';
  let current = -1;
  document.title = `${guide.title || guide.guideTitle} — ${guide.siteTitle || 'AI와 함께 배우는 가이드'}`;
  const guideDescription = document.querySelector('meta[name=description]');
  if (guideDescription && guide.description) guideDescription.content = guide.description;

  function mountGuideShell(config) {
    const root = document.querySelector('#guide-app');
    if (!root) throw new Error('Guide root element is missing.');
    root.innerHTML = `<div class="shell">
      <aside class="sidebar" id="sidebar">
        <div class="sidebar-top">
        <a class="guide-home-link" href="../"><span aria-hidden="true">←</span> 가이드 모음</a>
        <button id="sidebarDismiss" class="lnb-button sidebar-dismiss" type="button" aria-label="학습 목차 닫기" title="목차 접기" aria-expanded="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M9 4v16"/><path class="icon-expand" d="m12.5 9 3 3-3 3"/><path class="icon-collapse" d="m16 9-3 3 3 3"/></svg>
        </button>
        </div>
        <div class="brand"><span class="brandmark" aria-hidden="true">&lt;/&gt;</span><span><span id="guideBrandTitle"></span><small id="guideBrandSubtitle"></small></span></div>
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
function chapterHash(index){return index<0?'intro':chapters[index].anchor}
function nav(){let html='<a href="#intro" data-index="-1"><span class="num">⌂</span>학습 안내</a>';groups.forEach((g,i)=>{html+='<div class="group">'+esc(g)+'</div>';chapters.forEach((c,j)=>{if(c.group===i)html+='<a href="#'+chapterHash(j)+'" data-index="'+j+'"><span class="num">'+String(j+1).padStart(2,'0')+'</span><span>'+esc(c.title)+'</span></a>'})});$('#nav').innerHTML=html;updateNav()}
function updateNav(){document.querySelectorAll('#nav a').forEach(a=>{const active=Number(a.dataset.index)===current;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')})}

function render(){
 const anchor = location.hash.slice(1);
 current=chapters.findIndex(c=>c.anchor===anchor);
 updateNav();let html;
 if(current===-1){
  html=(guide.introLead ? '<header class="hero"><p class="lesson-lead">'+guide.introLead+'</p></header>' : '')+
    renderLearningGuide()+(guide.introHtml || '');
 }else{
  const c=chapters[current];
  const concepts = '<div class="concept-story">'+lessonParagraphs(c.conceptBlocks || c.concept)+'</div>'+
    (c.instructionCards ? renderInstructionCards(c.instructionCards) : '')+
    conceptFigures[current]+renderSources(c.sources)+(c.mis?'<div class="mis"><strong>주의할 점</strong>'+esc(c.mis)+'</div>':'');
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
  '<nav class="footer lesson-pagination" aria-label="장 이동"><button class="step" id="prev">← 이전 장</button><button class="step" id="next" '+(current===chapters.length-1?'disabled':'')+'>다음 장 →</button></nav>';
 }
 $('#diagramViewer').close();
 $('dialog.diagram-editor')?.close();
 $('#lessonBody').innerHTML=html;
 setupDiagramStageControls($('#lessonBody'));
 addDiagramControls($('#lessonBody'), lessonDiagrams[chapters[current]?.anchor], lessonSvgs[chapters[current]?.anchor]);
 if (current >= 0) renderLessonDiagrams(chapters[current].anchor);
 $('#lessonTitle').textContent=current===-1?'학습 안내':chapters[current].title;window.scrollTo(0,0);const active=$('#nav a.active');if(active)active.scrollIntoView({block:'nearest'});closeMenu()
}

const lessonStepNames = ['1. 실습하기', '2. 이해하기'];

function lessonStep(index, content, extraClass = '') {
  return '<section class="section lesson-step '+extraClass+'" aria-labelledby="lesson-step-'+index+'">'+
    '<h2 id="lesson-step-'+index+'">'+lessonStepNames[index]+'</h2>'+content+'</section>';
}

// Load the open-source renderer only on lessons that use Mermaid diagrams.
const mermaidTheme = {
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
let mermaidRenderer;
let nextDiagramId = 0;

function getMermaidRenderer() {
  if (!mermaidRenderer) {
    mermaidRenderer = import('https://cdn.jsdelivr.net/npm/mermaid@11.17.2/dist/mermaid.esm.min.mjs')
      .then(({default: mermaid}) => {
        mermaid.initialize({
          startOnLoad: false,
          securityLevel: 'strict',
          theme: 'base',
          themeVariables: {
            background: 'transparent',
            primaryColor: mermaidTheme.surface,
            primaryTextColor: mermaidTheme.fg,
            primaryBorderColor: mermaidTheme.border,
            lineColor: mermaidTheme.line,
            actorBkg: mermaidTheme.surface,
            actorBorder: mermaidTheme.border,
            actorTextColor: mermaidTheme.fg,
            actorLineColor: mermaidTheme.line,
            signalColor: mermaidTheme.line,
            signalTextColor: mermaidTheme.fg,
            labelBoxBkgColor: mermaidTheme.bg,
            labelBoxBorderColor: mermaidTheme.border,
            labelTextColor: mermaidTheme.fg,
            noteBkgColor: mermaidTheme.surface,
            noteBorderColor: mermaidTheme.border,
            noteTextColor: mermaidTheme.fg,
          },
        });
        return async (source, id) => (await mermaid.render(id, source)).svg;
      })
      .catch(error => {
        mermaidRenderer = undefined;
        throw error;
      });
  }
  return mermaidRenderer;
}

function prepareSequenceForDisplay(source) {
  // Put sequence numbers in the message labels so they stay readable at small sizes.
  let number = 0;
  return source
    .replace(/^[ \t]*autonumber(?:[ \t]+[^\r\n]*)?[ \t]*$/gm, '')
    .replace(/^([ \t]*)actor(?=\s)/gm, '$1participant')
    .replace(/^(\s*\w+\s*--?>>\s*\w+:\s*)(.+)$/gm,
      (_, prefix, label) => prefix+(++number)+'. '+label);
}

function styleMermaid(svg, id, title, description) {
  const template = document.createElement('template');
  template.innerHTML = svg.replace(/\bseq-arrow(?:-open)?\b/g, marker => id+'-'+marker);
  const rendered = template.content.querySelector('svg');
  if (!rendered) throw new Error('The sequence renderer returned no SVG.');
  rendered.id = id;
  rendered.classList.add('mermaid-svg');
  rendered.setAttribute('role', 'img');
  const titleNode = document.createElementNS('http://www.w3.org/2000/svg', 'title');
  const descriptionNode = document.createElementNS('http://www.w3.org/2000/svg', 'desc');
  titleNode.id = id+'-title';
  titleNode.textContent = title || '다이어그램';
  descriptionNode.id = id+'-description';
  descriptionNode.textContent = description || title || '가이드 시각화';
  rendered.insertBefore(descriptionNode, rendered.firstChild);
  rendered.insertBefore(titleNode, rendered.firstChild);
  rendered.setAttribute('aria-labelledby', titleNode.id+' '+descriptionNode.id);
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

function prepareSvg(source, id, title, description) {
  const template = document.createElement('template');
  template.innerHTML = source.trim();
  const rendered = template.content.querySelector('svg');
  if (!rendered) throw new Error('The SVG block contains no SVG element.');
  const titleNode = rendered.querySelector('title') || document.createElementNS('http://www.w3.org/2000/svg', 'title');
  const descriptionNode = rendered.querySelector('desc') || document.createElementNS('http://www.w3.org/2000/svg', 'desc');
  titleNode.id = id+'-title';
  titleNode.textContent = title || titleNode.textContent || 'SVG 그림';
  descriptionNode.id = id+'-description';
  descriptionNode.textContent = description || descriptionNode.textContent || titleNode.textContent;
  rendered.prepend(descriptionNode);
  rendered.prepend(titleNode);
  rendered.classList.add('guide-svg');
  rendered.setAttribute('role', 'img');
  rendered.setAttribute('aria-labelledby', titleNode.id+' '+descriptionNode.id);
  return rendered;
}

async function renderLessonDiagrams(anchor) {
  const sources = lessonDiagrams[anchor];
  const svgs = lessonSvgs[anchor] || [];
  if (!sources?.length && !svgs.length) return;
  let renderMermaid;
  if (sources?.length) {
    try {
      renderMermaid = await getMermaidRenderer();
    } catch (error) {
      console.warn('Mermaid renderer unavailable. Diagram descriptions remain visible.', error);
    }
  }
  for (const target of document.querySelectorAll('#lessonBody .mermaid-figure')) {
    const index = Number(target.dataset.mermaidIndex);
    const source = sources?.[index];
    const slot = target.querySelector('.visual-output');
    if (!source || !slot || !renderMermaid) continue;
    const {title, description, diagram} = mermaidMetadata(source);
    try {
      const isSequence = /^\s*sequenceDiagram\b/.test(diagram);
      const renderSource = isSequence ? prepareSequenceForDisplay(diagram) : diagram;
      const id = 'guide-mermaid-'+(++nextDiagramId);
      const svg = await renderMermaid(renderSource, id);
      slot.replaceChildren(styleMermaid(svg, id, title, description));
    } catch (error) {
      slot.textContent = 'Mermaid 그림을 표시하지 못했습니다.';
      console.warn('Could not render Mermaid diagram.', error);
    }
  }
  for (const target of document.querySelectorAll('#lessonBody .svg-figure')) {
    const index = Number(target.dataset.svgIndex);
    const source = svgs[index];
    const slot = target.querySelector('.visual-output');
    if (!source || !slot) continue;
    try {
      const title = target.querySelector('h3')?.textContent || 'SVG 그림';
      const description = target.querySelector('figcaption')?.textContent || '';
      slot.replaceChildren(prepareSvg(source, 'guide-svg-'+(++nextDiagramId), title, description));
    } catch (error) {
      slot.textContent = 'SVG 그림을 표시하지 못했습니다.';
      console.warn('Could not render SVG diagram.', error);
    }
  }
}

function renderSources(sources) {
  if (!sources.length) return '';
  const items = sources.map(([label, url]) => {
    const content = /^https?:\/\//i.test(url)
      ? '<a href="' + esc(url) + '">' + esc(label) + '<span aria-hidden="true">↗</span></a>'
      : '<span class="lesson-source-text">' + esc(label) + '</span>';
    return '<li>' + content + '</li>';
  });
  return '<section class="lesson-sources"><h2>참고 자료</h2><ul>' + items.join('') + '</ul></section>';
}

function renderLessonGoals(title, goals, className = '') {
  return '<div class="lesson-goals '+className+'"><strong>'+esc(title)+'</strong><ul>'+
    goals.map(goal => '<li>'+esc(goal).replace(/`([^`]+)`/g, '<code>$1</code>')+'</li>').join('')+'</ul></div>';
}

function lessonParagraphs(paragraphs) {
  const inline = value => esc(value)
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/`([^`]+)`/g, '<code>$1</code>');
  return paragraphs.map(block => {
    if (typeof block === 'string') return '<p>'+inline(block)+'</p>';
    if (block.type === 'table') return '<div class="lesson-table-wrap"><table class="lesson-table"><thead><tr>'+block.headers.map(cell=>'<th scope="col">'+inline(cell)+'</th>').join('')+'</tr></thead><tbody>'+block.rows.map(row=>'<tr>'+block.headers.map((_,index)=>'<td>'+inline(row[index] || '')+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
    return '<p>'+inline(block.text)+'</p>';
  }).join('');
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
  const parts = [request, chapter.mis].filter(Boolean);
  if (index + 2 === chapter.instructionPrompt) {
    for (const {title, paragraphs} of chapter.instructionCards || []) {
      parts.push(instructionMarkdown(title, paragraphs));
    }
  }
  return parts.join('\n\n');
}

function setupDiagramStageControls(body) {
  const controls = body.querySelector('[data-diagram-stage-controls]');
  const diagram = body.querySelector('[data-diagram-stage-image]');
  if (!controls || !diagram) return;

  const source = diagram.getAttribute('src');
  const buttons = controls.querySelectorAll('button[data-diagram-stage]');
  controls.addEventListener('click', event => {
    const button = event.target.closest('button[data-diagram-stage]');
    if (!button) return;

    const stage = button.getAttribute('aria-pressed') === 'true' ? '' : button.dataset.diagramStage;
    for (const control of buttons) {
      control.setAttribute('aria-pressed', String(control.dataset.diagramStage === stage));
    }
    diagram.src = stage ? source + '#stage-' + stage : source;
  });
}

const drawioOrigin = 'https://embed.diagrams.net';

function openDiagramEditor(button) {
  if ($('dialog.diagram-editor[open]')) return;
  const source = new URL(button.dataset.drawioEditor, location.href);
  if (source.origin !== location.origin || !source.pathname.endsWith('.drawio')) return;

  const dialog = document.createElement('dialog');
  dialog.className = 'diagram-viewer diagram-editor';
  dialog.setAttribute('aria-labelledby', 'diagramEditorTitle');
  dialog.innerHTML = '<header class="diagram-viewer-bar"><h2 id="diagramEditorTitle">구성도 편집</h2>'+
    '<button class="step diagram-close" type="button" autofocus>닫기</button></header>'+
    '<p class="diagram-editor-status" role="status">편집기를 불러오는 중입니다.</p>'+
    '<iframe title="draw.io 구성도 편집기" referrerpolicy="no-referrer" hidden></iframe>';
  const frame = dialog.querySelector('iframe');
  const status = dialog.querySelector('[role="status"]');
  const session = new AbortController();
  let loading = false;
  let loaded = false;
  let timer;

  function showError(message) {
    clearTimeout(timer);
    status.textContent = message;
    status.hidden = false;
  }

  dialog.querySelector('button').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => {
    clearTimeout(timer);
    session.abort();
    dialog.remove();
    if (button.isConnected) button.focus({preventScroll: true});
  }, {once: true});

  window.addEventListener('message', async event => {
    if (event.origin !== drawioOrigin || event.source !== frame.contentWindow) return;
    let data;
    try {
      data = typeof event.data === 'string' ? JSON.parse(event.data) : event.data;
    } catch {
      return;
    }
    if (data?.event === 'init' && !loading) {
      loading = true;
      try {
        const response = await fetch(source, {signal: session.signal});
        if (!response.ok) throw new Error('Diagram source unavailable');
        const xml = await response.text();
        if (session.signal.aborted) return;
        frame.contentWindow.postMessage(JSON.stringify({
          action: 'load', xml, title: '문의 처리 시스템 구성.drawio'
        }), drawioOrigin);
      } catch {
        if (!session.signal.aborted) showError('구성도 파일을 불러오지 못했습니다. 닫고 다시 시도해 주세요.');
      }
    } else if (data?.event === 'load' && loading) {
      clearTimeout(timer);
      loaded = true;
      frame.hidden = false;
      status.hidden = true;
    } else if (data?.event === 'save' && loaded && typeof data.xml === 'string') {
      const xml = new DOMParser().parseFromString(data.xml, 'application/xml');
      if (!['mxfile', 'mxGraphModel'].includes(xml.documentElement.localName) || xml.querySelector('parsererror')) {
        showError('편집한 구성도 파일을 만들지 못했습니다. 다시 저장해 주세요.');
        return;
      }

      const url = URL.createObjectURL(new Blob([data.xml], {type: 'application/xml;charset=utf-8'}));
      const link = document.createElement('a');
      link.href = url;
      link.download = source.pathname.split('/').pop().replace(/\.drawio$/, '-edited.drawio');
      document.body.append(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 30000);
      dialog.close();
    } else if (data?.event === 'exit') {
      dialog.close();
    }
  }, {signal: session.signal});

  document.body.append(dialog);
  dialog.showModal();
  timer = setTimeout(() => showError('draw.io 편집기에 연결하지 못했습니다. 연결을 확인하거나 구성도 파일을 직접 다운로드해 주세요.'), 20000);
  frame.src = drawioOrigin + '/?embed=1&proto=json&spin=1&noSaveBtn=1&lang=ko';
}

function addDiagramControls(body, mermaidSources = [], svgSources = []) {
  const diagrams = body.querySelectorAll('figure.mermaid-figure, figure.svg-figure, figure.guide-figure');
  for (const diagram of diagrams) {
    const title = diagram.querySelector('h3, figcaption')?.textContent.trim() || '다이어그램';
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
    let source = '';
    let language = '';
    if (diagram.classList.contains('mermaid-figure')) {
      source = mermaidSources[Number(diagram.dataset.mermaidIndex)] || '';
      language = 'mermaid';
    } else if (diagram.classList.contains('svg-figure')) {
      source = svgSources[Number(diagram.dataset.svgIndex)] || '';
      language = 'svg';
    }
    const frame = document.createElement('div');
    frame.className = 'diagram-frame';
    diagram.before(frame);
    if (source) {
      frame.insertAdjacentHTML('beforeend', copyButton(title+' '+language+' 복사', '```'+language+'\n'+source.trim()+'\n```', 'diagram-copy'));
    }
    frame.append(button, diagram);
  }
}
function copyButton(label, copyText, extraClass = '') {
  return '<button type="button" class="message-copy'+(extraClass ? ' '+extraClass : '')+'" data-copy-message="'+esc(copyText)+'" aria-label="'+esc(label+' 복사')+'" title="복사"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg></button>';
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
$('#main').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if (b.hasAttribute('data-drawio-editor')) {
  openDiagramEditor(b);
} else if (b.hasAttribute('data-copy-message')) {
  copy(b.dataset.copyMessage);
} else if(b.id==='prev')go(current-1);else if(b.id==='next'&&current<chapters.length-1)go(current+1)});
window.addEventListener('hashchange',render);document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!desktopViewport.matches&&mobileOpen){closeMenu();$('#menu').focus()}});nav();$('#chapterSearch').addEventListener('input',searchChapters);render();
})().catch(error => {
  const main = document.querySelector('#main, #guide-app');
  if (main) main.innerHTML = '<section class="section"><h1>가이드를 불러오지 못했습니다</h1><p>페이지를 웹 서버에서 열고 다시 시도해 주세요.</p></section>';
  console.error(error);
});

