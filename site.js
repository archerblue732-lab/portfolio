import { PROJECTS, TOOL_ICONS } from './projects-data.js';

const projectGrid = document.querySelector('#project-grid');
const contactDialog = document.querySelector('#contact-dialog');
const isArchive = Boolean(projectGrid);

function element(tag, className, content) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (content) node.textContent = content;
  return node;
}

const svgNamespace = 'http://www.w3.org/2000/svg';
const iconSymbols = new Map();
const svgSprite = document.createElementNS(svgNamespace, 'svg');
svgSprite.classList.add('svg-sprite');
svgSprite.setAttribute('aria-hidden', 'true');
document.body.prepend(svgSprite);

function iconReference(key) {
  const asset = TOOL_ICONS[key];
  const variant = document.documentElement.dataset.theme !== 'light' && asset.length > 1 ? 1 : 0;
  const symbolId = 'tool-logo-' + key + '-' + variant;
  if (iconSymbols.has(symbolId)) return '#' + symbolId;

  const { documentElement: mark } = new DOMParser().parseFromString(asset[variant], 'image/svg+xml');
  const symbol = document.createElementNS(svgNamespace, 'symbol');
  symbol.id = symbolId;
  for (const attribute of ['viewBox', 'preserveAspectRatio', 'fill', 'fill-rule', 'stroke', 'stroke-width']) {
    if (mark.hasAttribute(attribute)) symbol.setAttribute(attribute, mark.getAttribute(attribute));
  }

  // Keep clip paths, masks, and paint references local to each original brand mark.
  const ids = new Map();
  for (const node of mark.querySelectorAll('[id]')) {
    const original = node.id;
    node.id = symbolId + '-' + original;
    ids.set(original, node.id);
  }
  for (const node of mark.querySelectorAll('*')) {
    for (const attribute of node.attributes) {
      attribute.value = attribute.value.replace(/url\(#([^)]+)\)/g, (reference, id) =>
        ids.has(id) ? 'url(#' + ids.get(id) + ')' : reference);
      if (attribute.localName === 'href' && ids.has(attribute.value.slice(1))) {
        attribute.value = '#' + ids.get(attribute.value.slice(1));
      }
    }
  }
  for (const node of mark.children) symbol.append(document.importNode(node, true));
  svgSprite.append(symbol);
  iconSymbols.set(symbolId, symbol);
  return '#' + symbolId;
}

function brandIcon(key) {
  if (!Object.hasOwn(TOOL_ICONS, key)) return null;

  const logo = document.createElementNS(svgNamespace, 'svg');
  logo.classList.add('brand-icon');
  logo.setAttribute('aria-hidden', 'true');
  logo.setAttribute('focusable', 'false');
  logo.dataset.brand = key;
  const artwork = document.createElementNS(svgNamespace, 'use');
  artwork.setAttribute('href', iconReference(key));
  logo.append(artwork);
  return logo;
}

function toolIdentity(tool) {
  const logo = brandIcon(tool.key);
  if (!logo) return document.createTextNode(tool.name);

  const label = element('span', 'brand-label');
  label.append(logo, element('span', '', tool.name));
  return label;
}

const filterBar = document.querySelector('.filters');
const projectFilters = Array.from(document.querySelectorAll('[data-filter]'));

function positionFilterInset(animate = false) {
  const current = filterBar.querySelector('[aria-pressed="true"]');
  // Layout offsets exclude the hover lift, so the inset lands on the resting button.
  const { offsetLeft, offsetTop, offsetWidth, offsetHeight } = current;
  filterBar.classList.toggle('is-switching', animate);
  filterBar.style.setProperty('--filter-x', offsetLeft + 'px');
  filterBar.style.setProperty('--filter-y', offsetTop + 'px');
  filterBar.style.setProperty('--filter-width', offsetWidth + 'px');
  filterBar.style.setProperty('--filter-height', offsetHeight + 'px');
}

function setProjectFilter(category, animate = false) {
  for (const filter of projectFilters) {
    filter.setAttribute('aria-pressed', String(filter.dataset.filter === category));
  }
  for (const card of projectGrid.children) {
    card.hidden = category !== 'all' && !card.dataset.categories.split(' ').includes(category);
  }
  positionFilterInset(animate);
}

function renderArchive() {
  const fragment = document.createDocumentFragment();
  for (const project of PROJECTS) {
    const card = element('a', 'project-card');
    card.href = 'project.html?project=' + encodeURIComponent(project.slug);
    card.dataset.categories = project.categories.join(' ');

    const title = element('h2', 'project-card-title', project.title);
    title.id = 'project-card-' + project.slug;
    card.setAttribute('aria-labelledby', title.id);

    card.append(
      title,
      element('p', 'project-card-summary', project.shortSummary),
      element('span', 'project-action', 'View case study')
    );
    fragment.append(card);
  }
  projectGrid.append(fragment);
}

const categoryNames = {
  workflow: 'Workflow automation',
  api: 'API integrations',
  'ai-voice': 'AI voice and RAG'
};

function renderProjectCover(reading, project) {
  const tools = new Map(project.tools.map(tool => [tool.key, tool]));
  // Group tools used in parallel instead of drawing a chain between them.
  const stages = project.coverStages ?? project.tools.map(tool => [tool.key]);
  const cover = reading.querySelector('#cover-workflow');
  for (const keys of stages) {
    const stage = element('li', 'cover-step');
    const mark = element('span', 'cover-mark');
    const group = keys.map(key => tools.get(key));
    for (const tool of group) {
      const icon = brandIcon(tool.key);
      if (icon) mark.append(icon);
    }
    if (group.length > 1) stage.classList.add('cover-group');
    if (mark.childElementCount) stage.append(mark);
    stage.append(element('span', 'cover-label', group.map(tool => tool.name).join(', ')));
    cover.append(stage);
  }

  const categories = reading.querySelector('#project-categories');
  for (const category of project.categories) {
    const item = element('li');
    const link = element('a', '', categoryNames[category] ?? category);
    link.href = 'portfolio.html?filter=' + encodeURIComponent(category);
    item.append(link);
    categories.append(item);
  }

  const stack = reading.querySelector('#project-stack');
  for (const tool of tools.values()) {
    const item = element('li');
    const link = element('a');
    link.href = '#project-tool-' + tool.key;
    link.append(toolIdentity(tool));
    item.append(link);
    stack.append(item);
  }
}

function renderProjectPage() {
  const reading = document.querySelector('#project-reading');
  if (!reading) return;
  const slug = new URLSearchParams(location.search).get('project');
  const project = PROJECTS.find(item => item.slug === slug);
  if (!project) {
    document.querySelector('#project-not-found').hidden = false;
    document.title = 'Project not found - Mubashir Khalil';
    return;
  }

  document.title = project.title + ' - Mubashir Khalil';
  reading.querySelector('#project-title').textContent = project.title;
  renderProjectCover(reading, project);
  reading.querySelector('#project-overview-copy').replaceChildren(
    ...project.fullBrief.split('\n\n').map(paragraph => element('p', '', paragraph))
  );
  reading.querySelector('#project-tools').replaceChildren(...project.tools.map(tool => {
    const item = element('li', 'project-tool');
    item.id = 'project-tool-' + tool.key;
    const heading = element('div', 'project-tool-heading');
    const logo = brandIcon(tool.key);
    if (logo) heading.append(logo);
    heading.append(element('h3', '', tool.name));
    item.append(heading, element('p', '', tool.roleDescription));
    return item;
  }));
  reading.querySelector('#project-flow').replaceChildren(...project.workflowSteps.map(step => {
    const item = element('li', 'flow-step');
    const name = element('strong');
    name.append(toolIdentity({ key: step.toolKey, name: step.toolName }));
    item.append(name, element('p', '', step.action));
    return item;
  }));
  reading.querySelector('#project-outcome').textContent = project.outcome;
  reading.hidden = false;
}

if (isArchive) {
  renderArchive();

  const filterValues = new Set(projectFilters.map(filter => filter.dataset.filter));
  const params = new URLSearchParams(location.search);
  const requested = params.get('filter') || params.get('category');
  setProjectFilter(filterValues.has(requested) ? requested : 'all');

  const filterResize = new ResizeObserver(() => positionFilterInset());
  filterResize.observe(filterBar);
  for (const filter of projectFilters) {
    filterResize.observe(filter);
    filter.addEventListener('click', () => {
      const category = filter.dataset.filter;
      setProjectFilter(category, true);
      const url = new URL(location.href);
      url.searchParams.delete('category');
      if (category === 'all') url.searchParams.delete('filter');
      else url.searchParams.set('filter', category);
      history.replaceState(null, '', url);
    });
  }
}

renderProjectPage();

document.querySelectorAll('.project-grid').forEach(area => {
  const canReflect = matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)');
  let reflectionFrame = 0;
  let pointer;
  area.addEventListener('pointermove', event => {
    if (!canReflect.matches || event.pointerType === 'touch') return;
    pointer = event;
    if (reflectionFrame) return;

    reflectionFrame = requestAnimationFrame(() => {
      reflectionFrame = 0;
      const surface = pointer.target.closest('.project-card');
      if (!surface) return;
      const bounds = surface.getBoundingClientRect();
      surface.style.setProperty('--light-x', (pointer.clientX - bounds.left - bounds.width / 2) + 'px');
      surface.style.setProperty('--light-y', (pointer.clientY - bounds.top - bounds.height / 2) + 'px');
    });
  }, { passive: true });
});

const toolsList = document.querySelector('#hero-tools');
if (toolsList) {
  const stack = toolsList.closest('.stack');
  const tools = Array.from(toolsList.children);
  const allowToolsMotion = matchMedia('(prefers-reduced-motion: no-preference)');
  const speed = 40;

  for (const item of tools) {
    item.replaceChildren(toolIdentity({ key: item.dataset.tool, name: item.textContent.trim() }));
  }

  function sizeToolsLoop() {
    if (!allowToolsMotion.matches) return;

    const distance = toolsList.offsetWidth;
    toolsList.style.setProperty('--tools-duration', distance / speed + 's');
    for (const item of tools) {
      const exit = -(item.offsetLeft + item.offsetWidth);
      const enter = distance + exit;
      // Reposition each original item after it leaves the clip, without duplicating any logo.
      item.style.setProperty('--tools-enter', enter + 'px');
      item.style.setProperty('--tools-exit', exit + 'px');
      item.style.setProperty('--tools-delay', -enter / speed + 's');
    }
  }

  function syncToolsMotion() {
    stack.toggleAttribute('data-sliding', allowToolsMotion.matches);
    sizeToolsLoop();
  }

  allowToolsMotion.addEventListener('change', syncToolsMotion);
  if ('ResizeObserver' in window) new ResizeObserver(sizeToolsLoop).observe(toolsList);
  else addEventListener('resize', sizeToolsLoop);
  document.fonts?.ready.then(sizeToolsLoop);
  syncToolsMotion();
}

document.querySelectorAll('[data-contact]').forEach(button => {
  button.addEventListener('click', () => contactDialog?.showModal());
});

let pressedContactBackdrop = false;
function isContactBackdrop(event) {
  if (event.target !== contactDialog) return false;
  const { left, right, top, bottom } = contactDialog.getBoundingClientRect();
  return event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom;
}
contactDialog?.addEventListener('pointerdown', event => {
  pressedContactBackdrop = isContactBackdrop(event);
});
contactDialog?.addEventListener('click', event => {
  if (pressedContactBackdrop && isContactBackdrop(event)) contactDialog.close();
  pressedContactBackdrop = false;
});

// Both entry points use the same fields and the original webhook values.
const inquiryPlatforms = [
  { label: 'Make.com' },
  { label: 'n8n' },
  { label: 'Zapier' },
  { label: 'Retell AI and Supabase', value: 'AI Voice Agent (Retell / Supabase)' },
  { label: 'Custom API or OAuth 2.0', value: 'Custom API / OAuth 2.0' }
];

function createInquiryForm(embedded) {
  const form = element('form', embedded ? 'consult-form' : '');
  form.id = embedded ? 'consultation-form' : 'intake-form';
  form.setAttribute('aria-labelledby', embedded ? 'consult-form-title' : 'inquiry-title');
  form.innerHTML = `
    <label>${embedded ? 'Your Name' : 'Your name'}<input type="text" name="name" required autocomplete="name" placeholder="Alex Rivera"></label>
    <label>${embedded ? 'Work Email' : 'Work email'}<input type="email" name="email" required autocomplete="email" placeholder="alex@company.com"></label>
    <fieldset class="${embedded ? 'consult-options' : 'platform-options'}">
      <legend>${embedded ? 'Primary Platform' : 'Primary platform'}</legend>
    </fieldset>
    <label>What would you like to automate?<textarea name="details" rows="3" required placeholder="Tell me about the process, the tools, and what you want to achieve."></textarea></label>
    <p class="form-status" role="status" aria-atomic="true"></p>
    <button type="submit"></button>`;

  if (!embedded) form.elements.namedItem('name').autofocus = true;
  const options = form.querySelector('fieldset');
  const choices = embedded ? element('div', 'consult-choices') : options;
  if (embedded) options.append(choices);
  for (const [index, platform] of inquiryPlatforms.entries()) {
    const label = element('label');
    const radio = element('input');
    radio.type = 'radio';
    radio.name = 'platform';
    radio.value = platform.value ?? platform.label;
    radio.defaultChecked = index === 0;
    label.append(radio);
    if (embedded) {
      label.append(element('span', 'consult-tile', platform.label));
    } else {
      label.append(platform.label);
    }
    choices.append(label);
  }

  const status = form.querySelector('.form-status');
  const submit = form.querySelector('[type="submit"]');
  if (embedded) {
    submit.className = 'consult-submit';
    submit.append(element('span', '', 'Send Project Inquiry'));
  } else {
    status.id = 'form-status';
    submit.className = 'button button-primary';
    submit.textContent = 'Send project inquiry';
  }
  form.addEventListener('submit', sendInquiry);
  return form;
}

async function sendInquiry(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const submit = form.querySelector('[type="submit"]');
  const status = form.querySelector('.form-status');
  const caption = submit.querySelector('span');
  if (submit.disabled) return;

  submit.disabled = true;
  submit.setAttribute('aria-busy', 'true');
  if (caption) caption.textContent = 'Sending inquiry…';
  status.dataset.state = 'sending';
  status.textContent = 'Sending your inquiry…';
  const payload = Object.fromEntries(new FormData(form));
  payload.source = document.title;
  payload.submitted_at = new Date().toISOString();

  try {
    const response = await fetch(MAKE_WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    if (!response.ok) throw new Error('Inquiry submission failed');
    form.reset();
    status.dataset.state = 'success';
    status.textContent = 'Your inquiry has been sent.';
  } catch {
    status.dataset.state = 'error';
    status.textContent = caption ? 'Could not send. Please try again.' :
      'Your inquiry could not be sent. Check your connection and try again.';
  } finally {
    submit.disabled = false;
    submit.removeAttribute('aria-busy');
    if (caption) caption.textContent = 'Send Project Inquiry';
  }
}

contactDialog?.append(createInquiryForm(false));

// One footer component for content pages, including service details and articles.
// Special-purpose templates may also opt out with data-no-consultation on <body>.
function mountConsultation() {
  const footer = document.querySelector('footer.footer');
  const excluded = /(?:^|\/)(?:contact|legal|privacy|terms|cookies?|disclaimer|policies|policy|[\w-]+-policy)(?:[./_-]|$)/i;
  if (!footer || excluded.test(location.pathname) ||
      document.querySelector('body[data-no-consultation], #consultation, #project-not-found:not([hidden])')) return;

  const section = element('section', 'consultation');
  section.id = 'consultation';
  section.setAttribute('aria-labelledby', 'contact-title');
  section.innerHTML = `
    <div class="consult-inner">
      <div class="consult-story">
        <p class="consult-eyebrow">LET'S WORK TOGETHER</p>
        <h2 id="contact-title">Let's <span>Automate</span><br>Your Next Workflow.</h2>
        <p class="consult-lead">Transform repetitive tasks into intelligent workflows. Let's build powerful automation solutions that save time, reduce operational costs, and help your business scale.</p>
        <h3>What Happens Next?</h3>
        <ol class="consult-steps" role="list">
          <li>
            <span aria-hidden="true">01</span>
            <div><h4>Share Your Requirements</h4><p>Tell me about your business processes and automation challenges.</p></div>
          </li>
          <li>
            <span aria-hidden="true">02</span>
            <div><h4>Receive a Personalized Strategy</h4><p>I'll analyze your requirements and identify the most effective automation approach.</p></div>
          </li>
          <li>
            <span aria-hidden="true">03</span>
            <div><h4>Build, Test &amp; Deploy</h4><p>Let's transform your idea into a reliable, scalable automation solution.</p></div>
          </li>
        </ol>
      </div>
      <div class="consult-panel"><h3 id="consult-form-title">Tell me about your workflow</h3></div>
    </div>`;
  section.querySelector('.consult-panel').append(createInquiryForm(true));
  footer.before(section);

  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const visibility = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      section.classList.add('has-entered');
      visibility.disconnect();
    });
    visibility.observe(section);
  }
}
mountConsultation();

const root = document.documentElement;
const themeToggle = document.querySelector('.theme-toggle');
const themeColor = document.querySelector('meta[name="theme-color"]');
let selectedTheme = root.dataset.theme || 'dark';
let switchingTheme = false;

function applyTheme(theme) {
  root.dataset.theme = theme;
  const label = theme === 'light' ? 'Use dark theme' : 'Use light theme';
  themeToggle.setAttribute('aria-label', label);
  themeToggle.title = label;
  document.querySelectorAll('.brand-icon').forEach(logo => {
    const key = logo.dataset.brand;
    if (TOOL_ICONS[key]?.length > 1) logo.firstElementChild.setAttribute('href', iconReference(key));
  });
  themeColor.content = getComputedStyle(root).getPropertyValue('--page').trim();
}
applyTheme(selectedTheme);

async function revealTheme(theme) {
  if (reducedMotion.matches || !document.startViewTransition || document.hidden) {
    applyTheme(theme);
    return;
  }

  // Use the button center for pointer, touch and keyboard activation alike.
  const { left, top, width, height } = themeToggle.getBoundingClientRect();
  const x = left + width / 2;
  const y = top + height / 2;
  const radius = Math.ceil(Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))) + 1;

  // Some browsers retarget clicks on the captured page to <html> during a reveal.
  // Only handle taps that still land inside the original toggle.
  function handleSnapshotClick(event) {
    if (event.target !== root || event.clientX < left || event.clientX > left + width ||
        event.clientY < top || event.clientY > top + height) return;
    toggleTheme();
  }

  root.addEventListener('click', handleSnapshotClick);
  try {
    const transition = document.startViewTransition(() => {
      root.style.setProperty('--theme-origin', x + 'px ' + y + 'px');
      root.style.setProperty('--theme-radius', radius + 'px');
      root.classList.add('theme-revealing');
      applyTheme(theme);
    });
    // A resize or background tab can cause the browser to skip the capture.
    transition.ready.catch(() => {});
    await transition.finished;
  } catch {
    if (root.dataset.theme !== theme) applyTheme(theme);
  } finally {
    root.removeEventListener('click', handleSnapshotClick);
    root.classList.remove('theme-revealing');
    root.style.removeProperty('--theme-origin');
    root.style.removeProperty('--theme-radius');
  }
}

async function toggleTheme() {
  selectedTheme = selectedTheme === 'light' ? 'dark' : 'light';
  try { localStorage.setItem('portfolio-theme', selectedTheme); } catch {}

  // Coalesce rapid taps into the latest choice without overlapping snapshots.
  if (switchingTheme) return;
  switchingTheme = true;
  try {
    while (root.dataset.theme !== selectedTheme) await revealTheme(selectedTheme);
  } finally {
    switchingTheme = false;
  }
}
themeToggle.addEventListener('click', toggleTheme);

const doors = Array.from(document.querySelectorAll('.door-button'));
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const doorGrid = document.querySelector('.door-grid');
let enteringDoor = false;

function previewDoor(activeDoor) {
  doors.forEach(door => {
    const active = door === activeDoor;
    door.closest('.door-card').classList.toggle('is-previewing', active);
    door.setAttribute('aria-expanded', String(active));
    document.getElementById(door.getAttribute('aria-controls')).hidden = !active;
  });
}

function followDoorLink(link) {
  if (!reducedMotion.matches) {
    try { sessionStorage.setItem('portfolio-door-arrival', '1'); } catch {}
  }
  location.assign(link.href);
}

async function enterDoor(door) {
  if (enteringDoor) return;
  const panel = document.getElementById(door.getAttribute('aria-controls'));
  const link = panel.querySelector('a');
  if (reducedMotion.matches) {
    followDoorLink(link);
    return;
  }
  enteringDoor = true;
  previewDoor(door);
  const card = door.closest('.door-card');
  card.classList.add('is-entering');
  const frame = door.closest('.door-frame');
  let scene;
  try {
    await new Promise(resolve => setTimeout(resolve, 240));
    const rect = frame.getBoundingClientRect();
    const portal = frame.cloneNode(true);
    const leaf = portal.querySelector('.door-leaf');
    portal.querySelector('button').replaceWith(leaf);
    portal.classList.add('portal-door');
    const colors = getComputedStyle(frame);
    portal.style.setProperty('--door', colors.getPropertyValue('--door'));
    portal.style.setProperty('--door-shadow', colors.getPropertyValue('--door-shadow'));
    portal.style.top = rect.top + 'px';
    portal.style.left = rect.left + 'px';
    portal.style.width = rect.width + 'px';
    portal.style.height = rect.height + 'px';

    scene = element('div', 'portal-scene');
    scene.setAttribute('aria-hidden', 'true');
    const veil = element('div', 'portal-veil');
    scene.append(portal, veil);
    document.body.append(scene);
    const x = innerWidth / 2 - (rect.left + rect.width * 0.5);
    const y = innerHeight / 2 - (rect.top + rect.height * 0.52);
    const scale = Math.max(innerWidth / rect.width, innerHeight / rect.height) * 2.5;
    const zoom = portal.animate([
      { transform: 'none' },
      { transform: 'translate(' + x + 'px, ' + y + 'px) scale(' + scale + ')' }
    ], { duration: 570, easing: 'cubic-bezier(.5,0,.68,1)', fill: 'forwards' });
    veil.animate([{ opacity: 0, offset: .4 }, { opacity: 1 }], { duration: 570, fill: 'forwards' });
    await Promise.race([zoom.finished, new Promise(resolve => setTimeout(resolve, 720))]);
    const departure = scene;
    addEventListener('pagehide', () => departure.remove(), { once: true });
    setTimeout(() => departure.remove(), 1500);
    followDoorLink(link);
    scene = undefined;
  } catch {
    followDoorLink(link);
  } finally {
    scene?.remove();
    card.classList.remove('is-entering');
    previewDoor(null);
    enteringDoor = false;
  }
}

if (doorGrid) {
  doors.forEach(door => {
    const card = door.closest('.door-card');
    card.addEventListener('pointerenter', event => {
      if (event.pointerType === 'mouse' && !enteringDoor) previewDoor(door);
    });
    door.addEventListener('focus', () => {
      if (!enteringDoor) previewDoor(door);
    });
    door.addEventListener('click', () => enterDoor(door));
  });
  doorGrid.addEventListener('pointerleave', () => {
    if (!enteringDoor && !doorGrid.contains(document.activeElement)) previewDoor(null);
  });
  doorGrid.addEventListener('focusout', event => {
    if (!enteringDoor && !doorGrid.contains(event.relatedTarget)) previewDoor(null);
  });
}

document.querySelectorAll('.door-panel a').forEach(link => link.addEventListener('click', event => {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  enterDoor(link.closest('.door-card').querySelector('.door-button'));
}));

if (isArchive && !reducedMotion.matches) {
  try {
    if (sessionStorage.getItem('portfolio-door-arrival')) {
      sessionStorage.removeItem('portfolio-door-arrival');
      const arrival = element('div', 'portal-scene portal-arrival');
      arrival.setAttribute('aria-hidden', 'true');
      document.body.append(arrival);
      arrival.addEventListener('animationend', () => arrival.remove(), { once: true });
    }
  } catch {}
}

if ('IntersectionObserver' in window && !reducedMotion.matches) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-revealed');
      observer.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px 40px 0px' });
  document.querySelectorAll('.project-card, .service-card').forEach((node, index) => {
    if (node.getBoundingClientRect().top < innerHeight) return;
    node.style.setProperty('--reveal-delay', (index % 3) * 65 + 'ms');
    node.classList.add('motion-armed');
    observer.observe(node);
  });
}

const doorsTrack = document.querySelector('#door-explorer');
const doorsViewport = doorsTrack?.querySelector('.doors-viewport');
const doorSlots = Array.from(doorsTrack?.querySelectorAll('.door-slot') ?? []);
const canPinDoors = doorsTrack ? matchMedia(doorsTrack.dataset.pinMedia) : null;
const doorRevealDuration = 0.23;
const doorRise = 110;
let lastDoorProgress = -1;
let doorSlotStep = 0;

function trackProgress(track, viewport, pinTop = 0) {
  const bounds = track.getBoundingClientRect();
  const distance = bounds.height - viewport.getBoundingClientRect().height;
  return distance > 0 ? Math.max(0, Math.min(1, (pinTop - bounds.top) / distance)) : 0;
}

const heroTrack = document.querySelector('.hero-track');
const heroViewport = heroTrack?.querySelector('.hero');
const heroSkillGlass = heroViewport?.querySelector('.hero-skills');
const heroSkills = Array.from(heroViewport?.querySelectorAll('.hero-skill') ?? []);
let heroSkillWidths = [];
const heroHeader = document.querySelector('.site-header');
const canPinHero = heroTrack ? matchMedia(heroTrack.dataset.pinMedia) : null;
const heroSkillStops = [0, .25, .5, .75, .9, 1];
let heroHeaderHeight = 0;
let heroExtra = 0;
let lastHeroProgress = -1;

function heroSkillPosition(progress) {
  if (progress >= 1) return heroSkills.length - 1;

  const end = heroSkillStops.findIndex(stop => stop > progress);
  const start = end - 1;
  const fraction = (progress - heroSkillStops[start]) / (heroSkillStops[end] - heroSkillStops[start]);
  // Rest on each title, then share the last part of the interval with the next one.
  const transition = Math.max(0, (fraction - .48) / .52);
  return start + transition * transition * (3 - 2 * transition);
}

function measureHeroSkills() {
  heroSkillWidths = heroSkills.map(skill => skill.getBoundingClientRect().width);
  lastHeroProgress = -1;
  updateHeroProgress();
}

function updateHeroProgress() {
  if (!heroTrack) return;

  const progress = canPinHero.matches ? trackProgress(heroTrack, heroViewport, heroHeaderHeight - heroExtra) : 0;
  if (progress === lastHeroProgress) return;
  lastHeroProgress = progress;

  heroTrack.style.setProperty('--hero-remaining', String(1 - progress));
  const skillPosition = heroSkillPosition(progress);
  if (heroSkillWidths.length) {
    const from = heroSkillWidths[Math.floor(skillPosition)];
    const to = heroSkillWidths[Math.ceil(skillPosition)];
    const t = skillPosition % 1;
    // Make room for a longer label early, then narrow as the longer label fades.
    const mix = to > from ? 1 - (1 - t) ** 3 : t ** 3;
    heroSkillGlass.style.setProperty('--skill-width', (from + (to - from) * mix) + 'px');
  }
  heroSkills.forEach((skill, index) => {
    const offset = Math.max(-1, Math.min(1, index - skillPosition));
    const opacity = 1 - Math.abs(offset);
    skill.style.setProperty('--skill-shift', String(offset));
    skill.style.setProperty('--skill-opacity', String(opacity));
    skill.style.setProperty('--skill-visibility', opacity > 0 ? 'visible' : 'hidden');
  });
}

function syncHeroHeader() {
  const height = heroHeader.offsetHeight;
  if (heroHeaderHeight !== height) {
    heroHeaderHeight = height;
    heroTrack.style.setProperty('--hero-header-height', height + 'px');
  }
  // On short phones the intro scrolls just enough to fit the complete image before pinning.
  let extra = 0;
  if (mobilePanels.matches && canPinHero.matches) {
    // Read the same stable height as the CSS, even while Chrome's address bar slides away.
    const available = parseFloat(getComputedStyle(heroViewport).minHeight);
    if (Number.isFinite(available)) extra = Math.max(0, heroViewport.offsetHeight - available);
  }
  if (heroExtra !== extra) {
    heroExtra = extra;
    heroTrack.style.setProperty('--hero-extra', extra + 'px');
  }
  scheduleScrollUpdate();
}

function syncHeroMode() {
  if (!heroTrack) return;

  heroTrack.setAttribute('data-hero-controller', '');
  heroTrack.classList.toggle('is-pinned', canPinHero.matches);
  syncHeroHeader();
  lastHeroProgress = -1;
  updateHeroProgress();
}

function updateDoorProgress() {
  if (!doorsTrack || !canPinDoors.matches) return;
  const progress = trackProgress(doorsTrack, doorsViewport);
  if (progress === lastDoorProgress && doorSlotStep > 0) return;
  lastDoorProgress = progress;

  if (doorSlotStep === 0) {
    const gap = parseFloat(getComputedStyle(doorGrid).columnGap);
    doorSlotStep = doorSlots[0].offsetWidth + gap;
  }

  const phase = Math.min(doorSlots.length, progress / doorRevealDuration);
  const reveals = doorSlots.map((_, index) => {
    const fraction = Math.max(0, Math.min(1, phase - index));
    return fraction * fraction * (3 - 2 * fraction);
  });
  const visibleCount = reveals.reduce((total, reveal) => total + reveal, 0);
  const center = (Math.max(visibleCount, 1) - 1) / 2;
  doorSlots.forEach((slot, index) => {
    const reveal = reveals[index];
    const visible = reveal > 0;
    const interactive = reveal > 0.6;
    const x = visible ? (index - center) * doorSlotStep : 0;
    slot.style.setProperty('--door-x', x + 'px');
    slot.style.setProperty('--door-y', (1 - reveal) * doorRise + 'px');
    slot.style.setProperty('--door-reveal', String(reveal));
    slot.style.setProperty('--door-visibility', visible ? 'visible' : 'hidden');
    slot.toggleAttribute('data-door-interactive', interactive);
    if (slot.inert === interactive) slot.inert = !interactive;
  });
}

function syncDoorsMode() {
  if (!doorsTrack) return;
  doorsTrack.setAttribute('data-door-controller', '');
  lastDoorProgress = -1;
  doorSlotStep = 0;
  doorsTrack.classList.toggle('is-pinned', canPinDoors.matches);
  if (canPinDoors.matches) {
    updateDoorProgress();
    return;
  }
  doorSlots.forEach(slot => {
    slot.inert = false;
    slot.removeAttribute('data-door-interactive');
    slot.style.removeProperty('--door-visibility');
    slot.style.removeProperty('--door-reveal');
    slot.style.removeProperty('--door-x');
    slot.style.removeProperty('--door-y');
  });
}

const aboutTrack = document.querySelector('#about');
const aboutViewport = aboutTrack?.querySelector('.about-viewport');
const aboutPanels = Array.from(aboutTrack?.querySelectorAll('.about-panel') ?? []);
const canPinAbout = aboutTrack ? matchMedia(aboutTrack.dataset.pinMedia) : null;
let aboutStage = -1;
let aboutScrollDirection = 0;
let aboutScrollUnlock = 0;
const aboutPanelPause = 780;

function aboutStageForProgress(progress) {
  return Math.max(0, Math.min(aboutPanels.length - 1, Math.floor(progress * aboutPanels.length)));
}

function updateAboutStage() {
  if (!canPinAbout?.matches) return;

  const progress = trackProgress(aboutTrack, aboutViewport);
  const nextStage = aboutStageForProgress(progress);
  if (nextStage === aboutStage) return;
  aboutStage = nextStage;
  aboutPanels.forEach((panel, index) => {
    panel.dataset.state = index < nextStage ? 'before' : index > nextStage ? 'after' : 'active';
    panel.inert = index !== nextStage;
  });
}

function syncAboutMode() {
  if (!aboutTrack) return;

  aboutTrack.setAttribute('data-about-controller', '');
  aboutTrack.classList.toggle('is-pinned', canPinAbout.matches);
  aboutStage = -1;
  aboutScrollUnlock = 0;
  delete aboutTrack.dataset.ready;
  if (canPinAbout.matches) {
    updateAboutStage();
    requestAnimationFrame(() => {
      if (canPinAbout.matches) aboutTrack.dataset.ready = '';
    });
  } else {
    aboutPanels.forEach(panel => { panel.inert = false; });
  }
}

function guardPanelScroll(event, delta) {
  if (event.defaultPrevented || !event.cancelable || !delta || contactDialog.open) return;
  if (mobilePanels.matches) return stepMobilePanels(event, delta);
  if (!canPinAbout?.matches) return;

  const bounds = aboutTrack.getBoundingClientRect();
  const position = -bounds.top;
  const distance = bounds.height - aboutViewport.offsetHeight;
  const target = position + delta;
  if (distance <= 0 || Math.max(position, target) < 0 || Math.min(position, target) > distance) return;

  const direction = Math.sign(delta);
  const entering = position < 0 || position > distance;
  const now = performance.now();
  if (!entering && direction === aboutScrollDirection && now < aboutScrollUnlock) {
    event.preventDefault();
    return;
  }

  const stage = aboutStageForProgress(position / distance);
  const targetStage = aboutStageForProgress(target / distance);
  let stopAt = target;

  // Land just inside the adjoining panel so a large wheel delta cannot skip it.
  if (entering) {
    stopAt = direction > 0 ? 1 : distance - 1;
  } else if (stage !== targetStage) {
    const stepDistance = distance / aboutPanels.length;
    stopAt = direction > 0 ? (stage + 1) * stepDistance + 1 : stage * stepDistance - 1;
  } else if (target < 0 || target > distance) {
    return;
  }

  if (entering || stage !== targetStage) {
    aboutScrollDirection = direction;
    aboutScrollUnlock = now + aboutPanelPause;
  }
  event.preventDefault();
  window.scrollTo({ top: window.scrollY + bounds.top + stopAt, behavior: 'instant' });
  scheduleScrollUpdate();
}

if (aboutTrack) {
  addEventListener('wheel', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    const unit = event.deltaMode === 1 ? 40 : event.deltaMode === 2 ? innerHeight : 1;
    if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
    guardPanelScroll(event, event.deltaY * unit);
  }, { passive: false });

  addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey ||
        event.target.closest?.('input, textarea, select, [contenteditable], button, a')) return;

    const pageStep = innerHeight * 0.9;
    const keyDeltas = {
      ArrowDown: 40, ArrowUp: -40, PageDown: pageStep, PageUp: -pageStep,
      ' ': event.shiftKey ? -pageStep : pageStep,
    };
    if (Object.hasOwn(keyDeltas, event.key)) guardPanelScroll(event, keyDeltas[event.key]);
  });
}

const processTrack = document.querySelector('#my-process');
const processViewport = processTrack?.querySelector('.process-viewport');
const processSlides = Array.from(processTrack?.querySelectorAll('[data-process-stage]') ?? []);
const processStageCount = processTrack?.querySelectorAll('.process-steps article').length ?? 0;
const canPinProcess = matchMedia('(prefers-reduced-motion: no-preference) and (min-height: 32rem)');
let processStage = -1;
let scrollFrame = 0;

const mobilePanels = matchMedia('(max-width: 760px)');
const panelTracks = [
  { track: aboutTrack, viewport: aboutViewport, count: aboutPanels.length },
  { track: processTrack, viewport: processViewport, count: processStageCount }
].filter(({ track, viewport, count }) => track && viewport && count > 1);

// Use the same scroll positions for touch, wheel and keyboard. The sticky
// frame stays put, and the existing scroll controller animates the text.
function nextPanelPosition({ track, viewport, count }, delta, allowEntry) {
  if (!track.classList.contains('is-pinned')) return null;
  const bounds = track.getBoundingClientRect();
  const distance = bounds.height - viewport.getBoundingClientRect().height;
  if (distance <= 0) return null;
  // Land one CSS pixel inside each edge so rounding cannot move the sticky frame.
  const first = window.scrollY + bounds.top + 1;
  const last = first + distance - 2;
  const position = -bounds.top;
  // A finger may start a swipe just before the frame has snapped into place.
  const edge = allowEntry ? 2 : Math.min(96, viewport.clientHeight * .15);
  if (position < -edge) return allowEntry && position + delta >= 0 ? first : null;
  if (position > distance + edge) return allowEntry && position + delta <= distance ? last : null;

  const index = Math.max(0, Math.min(count - 1, Math.floor(position / distance * count)));
  const next = index + Math.sign(delta);
  if (next < 0 || next >= count) return null;
  return first + (last - first) * next / (count - 1);
}

function showPanelAt(top) {
  window.scrollTo({ top, behavior: 'instant' });
  scheduleScrollUpdate();
}

let panelWheelTime = -Infinity;
let panelDirection = 0;
function stepMobilePanels(event, delta) {
  const direction = Math.sign(delta);
  const now = performance.now();
  // Treat repeated wheel events from one trackpad flick as a single move.
  if (direction === panelDirection && now - panelWheelTime < 420) {
    event.preventDefault();
    return;
  }
  const tracks = direction > 0 ? panelTracks : [...panelTracks].reverse();
  for (const panel of tracks) {
    const top = nextPanelPosition(panel, delta, true);
    if (top === null) continue;
    event.preventDefault();
    panelDirection = direction;
    panelWheelTime = now;
    showPanelAt(top);
    break;
  }
}

for (const panel of panelTracks) {
  const { track, count } = panel;
  // Native stops catch touch momentum when entering from outside the section.
  const stops = element('div', 'panel-stops');
  stops.setAttribute('aria-hidden', 'true');
  for (let i = 0; i < count; i++) stops.append(element('span'));
  track.append(stops);

  let gesture;
  function reset() { gesture = null; }
  track.addEventListener('touchstart', event => {
    reset();
    if (!mobilePanels.matches || !track.classList.contains('is-pinned') ||
        event.touches.length !== 1 || window.visualViewport?.scale > 1.01 ||
        event.target.closest('a, button, input, select, textarea, [contenteditable]')) return;
    const touch = event.touches[0];
    gesture = { x: touch.clientX, y: touch.clientY, moved: false };
  }, { passive: true });

  track.addEventListener('touchmove', event => {
    if (!gesture) return;
    if (!event.cancelable || event.touches.length !== 1 || !mobilePanels.matches) {
      reset();
      return;
    }
    if (gesture.moved) {
      event.preventDefault();
      return;
    }
    const dx = gesture.x - event.touches[0].clientX;
    const dy = gesture.y - event.touches[0].clientY;
    const top = nextPanelPosition(panel, dy, false);
    // Leave horizontal gestures and outward swipes at either edge to the browser.
    if (Math.abs(dx) >= Math.abs(dy) || top === null) {
      reset();
      return;
    }
    event.preventDefault();
    if (Math.abs(dy) < 20) return;
    gesture.moved = true;
    showPanelAt(top);
  }, { passive: false });
  track.addEventListener('touchend', reset, { passive: true });
  track.addEventListener('touchcancel', reset, { passive: true });
}

function updateProcessStage() {
  if (!processTrack || !canPinProcess.matches) return;

  const position = trackProgress(processTrack, processViewport);
  const nextStage = Math.min(processStageCount - 1, Math.floor(position * processStageCount));
  if (nextStage === processStage) return;

  processStage = nextStage;
  processSlides.forEach(slide => {
    const index = Number(slide.dataset.processStage);
    slide.dataset.state = index < nextStage ? 'before' : index > nextStage ? 'after' : 'active';
  });
}

function syncProcessMode() {
  if (!processTrack) return;
  delete processTrack.dataset.ready;
  processStage = -1;
  processTrack.classList.toggle('is-pinned', canPinProcess.matches);
  updateProcessStage();
  if (canPinProcess.matches) {
    requestAnimationFrame(() => {
      if (canPinProcess.matches) processTrack.dataset.ready = '';
    });
  }
}

function updateScroll() {
  scrollFrame = 0;
  updateHeroProgress();
  updateDoorProgress();
  updateAboutStage();
  updateProcessStage();
}

function scheduleScrollUpdate() {
  if (!scrollFrame) scrollFrame = requestAnimationFrame(updateScroll);
}
addEventListener('scroll', scheduleScrollUpdate, { passive: true });
addEventListener('resize', () => {
  if (heroTrack) syncHeroHeader();
  doorSlotStep = 0;
  scheduleScrollUpdate();
});
doors.forEach(door => door.addEventListener('click', scheduleScrollUpdate));
canPinHero?.addEventListener('change', syncHeroMode);
if (heroSkillGlass) {
  if ('ResizeObserver' in window) {
    const heroResize = new ResizeObserver(syncHeroHeader);
    heroResize.observe(heroHeader);
    heroResize.observe(heroViewport);
    const skillObserver = new ResizeObserver(measureHeroSkills);
    heroSkills.forEach(skill => skillObserver.observe(skill, { box: 'border-box' }));
  } else {
    addEventListener('resize', measureHeroSkills);
  }
  document.fonts.ready.then(measureHeroSkills);
}
canPinDoors?.addEventListener('change', syncDoorsMode);
canPinAbout?.addEventListener('change', syncAboutMode);
canPinProcess.addEventListener('change', syncProcessMode);
addEventListener('pageshow', scheduleScrollUpdate);
syncHeroMode();
syncDoorsMode();
syncAboutMode();
syncProcessMode();
updateScroll();
