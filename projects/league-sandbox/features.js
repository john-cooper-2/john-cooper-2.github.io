// Every feature the site provides. Each one gets its own tab on index.html.
// To add a feature, add an entry below; it appears as a new tab.
//
//   {
//     id: 'lp-graph',                      // used in the URL: index.html#lp-graph
//     name: 'LP Graph',                    // tab label and panel title
//     summary: 'One sentence on what it is.',
//     shows: ['What the feature will show', '...'],
//     status: 'planned',                   // 'planned', 'in progress' or 'live'
//   },
const FEATURES = [
  {
    id: 'lp-graph',
    name: 'LP Graph',
    summary: 'Your League Points over time, game by game.',
    shows: [
      'LP after every ranked game, as a line',
      'Promotions and demotions marked on the line',
      'Win and loss streaks at a glance',
    ],
    status: 'planned',
  },
  {
    id: 'death-heatmap',
    name: 'Death Heatmap',
    summary: 'Where on the map you die most.',
    shows: [
      'Every death plotted on Summoner\'s Rift',
      'Hot spots where deaths cluster',
      'Filters for early, mid and late game',
    ],
    status: 'planned',
  },
  {
    id: 'gold-lead',
    name: 'Gold-Lead Curves',
    summary: 'How your team\'s gold lead rises and falls over a game.',
    shows: [
      'Gold lead or deficit, minute by minute',
      'Your average curve across recent games',
      'The moments where leads were won or thrown',
    ],
    status: 'planned',
  },
  {
    id: 'tilt-detector',
    name: 'Tilt Detector',
    summary: 'Whether your play drops off after losses.',
    shows: [
      'How you perform after one, two or three losses in a row',
      'Sessions where results slid downhill',
      'A sign of when it\'s time to take a break',
    ],
    status: 'planned',
  },
  {
    id: 'champion-report-cards',
    name: 'Champion Report Cards',
    summary: 'A grade card for every champion you play.',
    shows: [
      'Win rate, KDA, CS per minute and vision for each champion',
      'How each compares with your overall average',
      'Your strongest and weakest picks',
    ],
    status: 'planned',
  },
  {
    id: 'laning-vs-late',
    name: 'Laning vs. Late Game',
    summary: 'How you do in lane compared with the rest of the game.',
    shows: [
      'Gold, CS and XP differences at 14 minutes',
      'The same numbers at the end of the game',
      'Whether you tend to win lane, fall off, or scale',
    ],
    status: 'planned',
  },
  {
    id: 'match-stories',
    name: 'Match Stories',
    summary: 'A single game told as a story of its key moments.',
    shows: [
      'First blood, objectives and big fights in order',
      'Turning points where the game swung',
      'Your part in each moment',
    ],
    status: 'planned',
  },
  {
    id: 'ping-profile',
    name: 'Ping Profile',
    summary: 'How you communicate with your team through pings.',
    shows: [
      'Which pings you use and how often',
      'How your pinging compares between wins and losses',
      'Your pinging habits by role',
    ],
    status: 'planned',
  },
  {
    id: 'build-paths',
    name: 'Build Paths',
    summary: 'The order you buy items in, and how it works out.',
    shows: [
      'Your item order on each champion',
      'Which builds you win with most',
      'When each item gets finished',
    ],
    status: 'planned',
  },
];

(function buildTabs() {
  const tabList = document.getElementById('tab-list');
  const panels = document.getElementById('tab-panels');
  const tabs = [];

  FEATURES.forEach((f, i) => {
    const tab = document.createElement('button');
    tab.type = 'button';
    tab.className = 'tab';
    tab.id = 'tab-' + f.id;
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-controls', 'panel-' + f.id);
    tab.textContent = f.name;                 // textContent: never treated as code
    tab.addEventListener('click', () => select(i, true));
    tabList.appendChild(tab);
    tabs.push(tab);

    const panel = document.createElement('section');
    panel.className = 'tab-panel';
    panel.id = 'panel-' + f.id;
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', tab.id);
    panel.tabIndex = 0;
    panel.hidden = true;

    const title = document.createElement('h2');
    title.textContent = f.name;
    if (f.status && f.status !== 'live') {
      const badge = document.createElement('span');
      badge.className = 'status';
      badge.textContent = f.status;
      title.appendChild(badge);
    }

    const summary = document.createElement('p');
    summary.className = 'summary';
    summary.textContent = f.summary;

    panel.append(title, summary);

    if (f.shows && f.shows.length) {
      const label = document.createElement('h3');
      label.textContent = 'What it will show';
      const list = document.createElement('ul');
      for (const item of f.shows) {
        const li = document.createElement('li');
        li.textContent = item;
        list.appendChild(li);
      }
      panel.append(label, list);
    }

    panels.appendChild(panel);
  });

  function select(i, focus) {
    tabs.forEach((tab, j) => {
      const on = i === j;
      tab.setAttribute('aria-selected', String(on));
      tab.tabIndex = on ? 0 : -1;             // only the open tab is in the Tab order
      document.getElementById(tab.getAttribute('aria-controls')).hidden = !on;
    });
    if (focus) tabs[i].focus();
    // When the tabs are a sideways row (narrow screens), bring the open one into view
    tabList.scrollLeft = tabs[i].offsetLeft - (tabList.clientWidth - tabs[i].offsetWidth) / 2;
    history.replaceState(null, '', '#' + FEATURES[i].id); // each tab has its own link
  }

  // Arrow keys move between tabs; Home and End jump to the first and last.
  tabList.addEventListener('keydown', (e) => {
    const current = tabs.indexOf(document.activeElement);
    if (current < 0) return;
    const last = tabs.length - 1;
    const next = {
      ArrowDown: current === last ? 0 : current + 1,
      ArrowRight: current === last ? 0 : current + 1,
      ArrowUp: current === 0 ? last : current - 1,
      ArrowLeft: current === 0 ? last : current - 1,
      Home: 0,
      End: last,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    select(next, true);
  });

  function fromHash() {
    const i = FEATURES.findIndex((f) => '#' + f.id === location.hash);
    select(i >= 0 ? i : 0, false);
  }

  window.addEventListener('hashchange', fromHash);
  fromHash();
})();
