// Skills shared across the build logs, so a skill keeps levelling up from one log to the next.
//
// LOGS lists every build log in the order they were written, with the skills it trained.
// The names must match the <strong> on that log's skill cards exactly.
// On each log, a skill's level is how many logs up to and including that one trained it:
// the first time it shows "Skill unlocked · Lv 1", after that "Level up · 1 → 2" and so on.
//
// To add a log: give its .quest-log a data-log attribute (its folder name), list it at the end of LOGS,
// and load this file and skills.css on its page.
(function () {
  const LOGS = [
    { id: 'home-lab-nas', skills: ['Virtualisation', 'Linux administration', 'Storage', 'Networking', 'Troubleshooting', 'Security', 'Hardware', 'Documentation'] },
    { id: 'home-lab-pihole-unbound', skills: ['DNS', 'DHCP', 'Linux administration', 'Networking', 'Security', 'Troubleshooting', 'Recovery planning', 'Documentation'] },
    { id: 'home-lab-tailscale', skills: ['Remote access', 'Networking', 'DNS', 'Security', 'Linux administration', 'Troubleshooting', 'Documentation'] },
    { id: 'home-lab-docker-caddy', skills: ['Virtualisation', 'Containers', 'TLS certificates', 'DNS', 'Security', 'Linux administration', 'Troubleshooting', 'Documentation'] },
  ];

  const quest = document.querySelector('.quest-log[data-log]');
  if (!quest) return;
  const at = LOGS.findIndex((log) => log.id === quest.dataset.log);
  if (at === -1) return;
  const levelOf = (skill) => LOGS.slice(0, at + 1).filter((log) => log.skills.includes(skill)).length;

  let unlocked = 0;
  let levelUps = 0;
  for (const card of quest.querySelectorAll('.ach')) {
    const name = card.querySelector('.ach-text strong');
    const skill = name.textContent.trim();
    const level = levelOf(skill);
    if (!level) { console.warn(`skills.js: "${skill}" isn't listed for ${quest.dataset.log}`); continue; }

    const badge = document.createElement('span');
    badge.className = 'ach-lv';
    badge.textContent = `Lv ${level}`;
    name.append(' ', badge);

    if (level > 1) {
      card.classList.add('is-levelup');
      card.querySelector('.k-open').textContent = `Level up · ${level - 1} → ${level}`;
      levelUps += 1;
    } else {
      card.classList.add('is-first'); // a first unlock: its Lv 1 badge glows (skills.css)
      unlocked += 1;
    }
  }

  // The stats line: "3 new skills · 5 level-ups" instead of a plain count.
  const stat = quest.querySelector('[data-stat="skills"]');
  if (stat) {
    const plural = (n, word) => `<b>${n}</b> ${word}${n === 1 ? '' : 's'}`;
    stat.innerHTML = levelUps ? `${plural(unlocked, 'new skill')} · ${plural(levelUps, 'level-up')}` : `${plural(unlocked, 'skill')} unlocked`;
  }
})();
