const posts = [
  {
    slug: 'intelligence-and-the-systems-around-it',
    title: 'Intelligence and the systems around it',
    date: 'December 2026',
    readingTime: '5 min read',
    summary: 'A useful system is shaped by more than the model at its centre. Context, boundaries, and the people around it matter just as much.',
    paragraphs: [
      ['p', 'When we talk about intelligent software, it is easy to focus on the most visible part: the model. But a model rarely works alone. It receives information from somewhere, makes a suggestion, and hands that suggestion to another part of a system—or to a person.'],
      ['h2', 'The edges do the important work'],
      ['p', 'The surrounding system decides what information is relevant, what the model is allowed to do, and what happens when the answer is incomplete. Those choices are less dramatic than a fluent response, but they often determine whether the whole thing is useful.'],
      ['p', 'A support assistant needs reliable account context. An invoice workflow needs a clear approval boundary. A recommendation needs a way to be checked and corrected. In each case, the connections around the model carry much of the responsibility.'],
      ['h2', 'Good connections create good boundaries'],
      ['p', 'Integration is sometimes described as moving data from one system to another. In practice, it is also the work of agreeing on meaning: which record is authoritative, when a change is final, and who is responsible if two systems disagree.'],
      ['p', 'That work becomes even more important when software can take action. A clear boundary gives a person room to review a decision, gives the system a safe way to retry, and makes it possible to understand what happened later.'],
      ['blockquote', 'The useful question is not only “What can this model do?” It is also “What should the surrounding system let it do?”'],
      ['h2', 'Build the whole path'],
      ['p', 'I find it helpful to draw the full path before choosing a tool: where the information begins, how it is checked, which decisions need a person, and what a good recovery looks like. The answer is usually a combination of software, clear contracts, and thoughtful operational design.'],
      ['p', 'That is where intelligence starts to feel practical—not as a feature in isolation, but as one capable part of a system people can trust.']
    ]
  },
  {
    slug: 'designing-for-the-retry',
    title: 'Designing for the retry',
    date: 'November 2026',
    readingTime: '4 min read',
    summary: 'A retry is a design decision. It deserves the same care as the first attempt.',
    paragraphs: [
      ['p', 'Distributed systems fail in ordinary ways: a timeout, a temporary outage, a response that arrives too late. The interesting question is what the system does next.'],
      ['h2', 'A retry can repeat the wrong thing'],
      ['p', 'If a request times out after the other system has already accepted it, sending it again may create a duplicate. Before adding retries, decide how the operation can be recognized, safely repeated, or reconciled.'],
      ['p', 'That might mean an idempotency key, a durable message, or a small process for checking the destination before trying again. The right choice depends on the business operation—not just the connector settings.'],
      ['h2', 'Make recovery visible'],
      ['p', 'A useful recovery path records what was attempted, what is still pending, and what a person can do when automation cannot reach a safe conclusion. Then a retry becomes a controlled next step instead of a hopeful loop.']
    ]
  },
  {
    slug: 'a-contract-is-a-conversation',
    title: 'A contract is a conversation',
    date: 'October 2026',
    readingTime: '3 min read',
    summary: 'API contracts help teams agree on how a system behaves when the easy assumptions run out.',
    paragraphs: [
      ['p', 'An API contract is often treated as a document to finish before implementation. I think of it as a conversation that makes hidden assumptions visible.'],
      ['h2', 'Start with the awkward cases'],
      ['p', 'What does an empty result mean? Can a field be absent, or can it be explicitly null? What happens when an update arrives twice? These questions reveal the expectations that a happy-path example leaves out.'],
      ['p', 'When the teams who produce and consume an API can answer them together, the contract becomes a shared description of behavior. It gives implementation a clearer shape and gives change somewhere to begin.']
    ]
  }
];

const projects = [
  {
    name: 'Papertunnel',
    type: 'Product · In progress',
    summary: 'A document delivery product for sending completed PDFs by online fax or physical mail, with delivery tracking.',
    link: 'https://papertunnel.com',
    linkLabel: 'Visit Papertunnel'
  }
];

const skillGroups = [
  { title: 'Programming', icon: '<path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>', items: ['Python', 'Go'] },
  { title: 'Cloud', icon: '<path d="M7.5 18.5h9.9a4.1 4.1 0 0 0 .5-8.2A6.2 6.2 0 0 0 6 9.5a4.5 4.5 0 0 0 1.5 9Z"/>', items: ['AWS', 'Azure'] },
  { title: 'Integration', icon: '<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="m8.2 10.9 7.5-3.8M8.2 13.1l7.5 3.8"/>', items: ['MuleSoft', 'Workato', 'Azure Integrations'] },
  { title: 'Containers', icon: '<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z"/><path d="m4.5 7.7 7.5 4.4 7.5-4.4M12 12.2V21"/>', items: ['Docker', 'Kubernetes (K8s)'] },
  { title: 'Infrastructure as Code', icon: '<path d="M4 7h16M4 12h16M4 17h16"/><circle cx="9" cy="7" r="2"/><circle cx="15" cy="12" r="2"/><circle cx="7" cy="17" r="2"/>', items: ['Terraform', 'Ansible', 'Helm'] }
];

const app = document.querySelector('#content');
const cleanPath = () => decodeURI(location.pathname).replace(/\/+$/, '') || '/';
const esc = value => String(value).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]);

function setActiveNav(route) {
  document.querySelectorAll('.primary-nav a').forEach(link => {
    const active = link.dataset.route === route;
    link.classList.toggle('active', active);
    if (active) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
}

function aboutPage() {
  document.title = 'Nagaraju Kshathriya — About';
  return `<section class="intro page-enter">
    <p class="eyebrow">ABOUT</p>
    <h1>Making systems<br>work <em>together.</em></h1>
    <div class="intro-copy"><p>I’m Nagaraju, an integration architect and product builder based in Bengaluru. I work on the connections between business systems—making them clear, dependable, and useful to the people who rely on them.</p><p>Outside client work, I’m building <a class="text-link" href="https://papertunnel.com" target="_blank" rel="noreferrer">Papertunnel</a> and learning by making small things with software, infrastructure, and ideas.</p></div>
  </section>`;
}

function projectsPage() {
  document.title = 'Projects — Nagaraju Kshathriya';
  return `<section class="page-heading"><p class="eyebrow">PROJECTS</p><h1>Things I’m<br><em>working on.</em></h1><p class="heading-note">A product I’m building with care.</p></section>
  <section class="project-list">${projects.map(item => `<article class="project-row"><div class="project-body"><p class="eyebrow">${esc(item.type)}</p><h2>${esc(item.name)}</h2><p>${esc(item.summary)}</p>${item.link ? `<a class="text-link" href="${esc(item.link)}" target="_blank" rel="noreferrer">${esc(item.linkLabel)}</a>` : ''}</div></article>`).join('')}</section>`;
}

function skillsPage() {
  document.title = 'Skills — Nagaraju Kshathriya';
  return `<section class="page-heading"><p class="eyebrow">SKILLS</p><h1>Tools for<br><em>building systems.</em></h1><p class="heading-note">A practical toolkit across code, cloud, integration, containers, and infrastructure.</p></section>
  <section class="skills-grid" aria-label="Technical skills">${skillGroups.map(group => `<article class="skill-card"><div class="skill-card-heading"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${group.icon}</svg><h2>${esc(group.title)}</h2></div><ul>${group.items.map(item => `<li>${esc(item)}</li>`).join('')}</ul></article>`).join('')}</section>`;
}

function thoughtsPage() {
  document.title = 'Thoughts — Nagaraju Kshathriya';
  return `<section class="page-heading"><p class="eyebrow">THOUGHTS</p><h1>Notes from the<br><em>work in progress.</em></h1><p class="heading-note">Writing about systems, software, and the ideas that stay with me.</p></section>
  <section class="thoughts-index">${posts.map(post => `<a class="thought-row" href="/thoughts/${esc(post.slug)}"><span class="thought-meta">${esc(post.date)} <i>·</i> ${esc(post.readingTime)}</span><span class="thought-title">${esc(post.title)}</span><span class="thought-summary">${esc(post.summary)}</span></a>`).join('')}</section>`;
}

function articlePage(post) {
  document.title = `${post.title} — Nagaraju Kshathriya`;
  const body = post.paragraphs.map(([type, text]) => type === 'blockquote' ? `<blockquote>${esc(text)}</blockquote>` : `<${type}>${esc(text)}</${type}>`).join('');
  return `<article class="article"><a class="back-link" href="/thoughts">All thoughts</a><header class="article-header"><p class="eyebrow">${esc(post.date)} <span>·</span> ${esc(post.readingTime)}</p><h1>${esc(post.title)}</h1><p class="article-deck">${esc(post.summary)}</p></header><div class="article-content">${body}</div><footer class="article-end"><span>—</span><a href="/thoughts">More thoughts</a></footer></article>`;
}

function notFound() {
  document.title = 'Page not found — Nagaraju Kshathriya';
  return `<section class="page-heading"><p class="eyebrow">404</p><h1>Nothing to<br><em>see here.</em></h1><a class="text-link" href="/">Back to About</a></section>`;
}

function pageFor(path) {
  if (path === '/') return aboutPage();
  if (path === '/projects') return projectsPage();
  if (path === '/skills') return skillsPage();
  if (path === '/thoughts') return thoughtsPage();
  if (path.startsWith('/thoughts/')) {
    const post = posts.find(item => item.slug === path.slice('/thoughts/'.length));
    return post ? articlePage(post) : notFound();
  }
  return notFound();
}

function createSheet(path, opening = false, direction = 'forward') {
  const sheet = document.createElement('div');
  sheet.className = `page-sheet turn-${direction}${opening ? ' page-sheet-opening' : ''}`;
  sheet.innerHTML = pageFor(path);
  app.replaceChildren(sheet);
  const section = path === '/' ? 'about' : path === '/projects' ? 'projects' : path === '/skills' ? 'skills' : path.startsWith('/thoughts') ? 'thoughts' : '';
  setActiveNav(section);
  currentPath = path;
  window.scrollTo(0, 0);
  return sheet;
}

let navigationId = 0;
let currentPath = null;
function routePosition(path) {
  if (path === '/') return 0;
  if (path === '/projects') return 1;
  if (path === '/skills') return 2;
  if (path === '/thoughts') return 3;
  return path.startsWith('/thoughts/') ? 4 : 0;
}

function render(path = cleanPath(), animate = false) {
  const id = ++navigationId;
  const oldSheet = app.querySelector('.page-sheet');
  if (!oldSheet || !animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    createSheet(path);
    return;
  }

  const direction = routePosition(path) < routePosition(currentPath) ? 'backward' : 'forward';
  playPaperSound('close');
  oldSheet.classList.remove('page-sheet-opening', 'turn-forward', 'turn-backward');
  oldSheet.classList.add(`turn-${direction}`, 'page-sheet-closing');
  let finished = false;
  let fallback;
  const finishClosing = event => {
    if (finished || (event && (event.target !== oldSheet || !event.animationName.startsWith('page-close-')))) return;
    finished = true;
    clearTimeout(fallback);
    oldSheet.removeEventListener('animationend', finishClosing);
    oldSheet.remove();
    if (id !== navigationId) return;
    createSheet(path, true, direction);
    playPaperSound('open');
  };
  oldSheet.addEventListener('animationend', finishClosing);
  fallback = setTimeout(() => finishClosing(), 430);
}

let audioContext;
let soundEnabled = localStorage.getItem('pageSound') !== 'off';
const soundToggle = document.querySelector('#sound-toggle');

function updateSoundControl() {
  soundToggle.setAttribute('aria-pressed', String(soundEnabled));
  soundToggle.querySelector('.sound-state').textContent = soundEnabled ? 'Sound on' : 'Sound off';
  soundToggle.querySelector('.sound-icon').textContent = soundEnabled ? '♫' : '♪';
}

function playPaperSound(action) {
  if (!soundEnabled) return;
  try {
    const AudioEngine = window.AudioContext || window.webkitAudioContext;
    if (!AudioEngine) return;
    audioContext ||= new AudioEngine();
    if (audioContext.state === 'suspended') audioContext.resume();
    const duration = action === 'close' ? .17 : .22;
    const length = Math.floor(audioContext.sampleRate * duration);
    const buffer = audioContext.createBuffer(1, length, audioContext.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / length);
    const source = audioContext.createBufferSource();
    const filter = audioContext.createBiquadFilter();
    const gain = audioContext.createGain();
    source.buffer = buffer;
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(action === 'close' ? 1950 : 720, audioContext.currentTime);
    filter.frequency.exponentialRampToValueAtTime(action === 'close' ? 620 : 2600, audioContext.currentTime + duration * .78);
    filter.Q.value = .8;
    gain.gain.setValueAtTime(.0001, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(action === 'close' ? .055 : .065, audioContext.currentTime + .025);
    gain.gain.exponentialRampToValueAtTime(.0001, audioContext.currentTime + duration);
    source.connect(filter).connect(gain).connect(audioContext.destination);
    source.start();
    source.stop(audioContext.currentTime + duration);
  } catch {}
}

soundToggle.addEventListener('click', () => {
  soundEnabled = !soundEnabled;
  localStorage.setItem('pageSound', soundEnabled ? 'on' : 'off');
  updateSoundControl();
  if (soundEnabled) playPaperSound('open');
});
updateSoundControl();

document.addEventListener('click', event => {
  const link = event.target.closest('a');
  if (!link || link.target || link.origin !== location.origin || !link.pathname.startsWith('/')) return;
  if (!['/', '/projects', '/skills', '/thoughts'].includes(link.pathname) && !link.pathname.startsWith('/thoughts/')) return;
  event.preventDefault();
  if (link.pathname !== cleanPath()) history.pushState({}, '', link.pathname);
  else return;
  render(link.pathname, true);
});
window.addEventListener('popstate', () => render(cleanPath(), true));
document.querySelector('#year').textContent = new Date().getFullYear();
render();
