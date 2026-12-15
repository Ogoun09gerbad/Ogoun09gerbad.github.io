// Floating button that switches between the three ways to read the portfolio.
{
const pages = [['portfolio.html', 'Interface'], ['terminal.html', 'Terminal'], ['book.html', 'Book'], ['index.html', 'Start page']];
const here = location.pathname.split('/').pop();
const d = document.createElement('details'); d.className = 'switch';
d.innerHTML = `<summary aria-label="Change mode" title="Change mode"><svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="M2 2h7v7H2zM11 2h7v7h-7zM2 11h7v7H2zM11 11h7v7h-7z"/></svg></summary><nav>${pages.filter(p => p[0] !== here).map(([u, n]) => `<a href="${u}">${n}</a>`).join('')}</nav>`;
document.body.append(d);
document.addEventListener('click', e => { if (!d.contains(e.target)) d.open = false; });
}
