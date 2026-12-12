const links = Array.from(document.querySelectorAll('nav a'));

function showPage() {
  const current = links.find(link => link.hash === location.hash) || links[0];

  for (const link of links) {
    const section = document.querySelector(link.hash);
    section.hidden = link !== current;

    if (link === current) {
      link.setAttribute('aria-current', 'page');
    } else {
      link.removeAttribute('aria-current');
    }
  }

  document.title = current === links[0] ? 'Sergio Thoumi' : current.textContent + ' — Sergio Thoumi';
}

showPage();
window.addEventListener('hashchange', showPage);

// Keep the original plain-text addresses usable without JavaScript.
for (const contact of document.querySelectorAll('address span')) {
  const email = contact.textContent.replaceAll(' dot ', '.').replace(' at ', '@');
  const link = document.createElement('a');
  link.href = 'mailto:' + email;
  link.textContent = email;
  contact.replaceChildren(link);
}
