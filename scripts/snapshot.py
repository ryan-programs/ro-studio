"""Combine the exported pages into one static preview file (development only).

The Next.js client router cannot run inside the artifact viewer's frame, so
the preview drops Next's scripts and adds a little plain script instead:
  - pages switch on the URL hash (#home, #portfolio, #portfolio-food, ...)
  - the mobile menu, the hero entrance and a simple photo lightbox work
  - styles, fonts and photos are inlined; each photo is stored once.

Usage: python3 scripts/snapshot.py OUT_DIR PREVIEW_FILE
"""
import base64
import json
import os
import re
import sys

out_dir, target = sys.argv[1], sys.argv[2]
root = os.path.dirname(os.path.abspath(__file__))
public = os.path.join(root, "..", "public")


def read(rel):
    return open(os.path.join(out_dir, rel), encoding="utf-8").read()


def main_of(html):
    m = re.search(r'<main id="main"[^>]*>(.*)</main>', html, re.S)
    return m.group(1)


# Pages to include: id -> exported file
pages = {"home": "index.html", "portfolio": "portfolio/index.html"}
for name in ("services", "about", "contact", "thank-you"):
    if os.path.isfile(os.path.join(out_dir, name, "index.html")):
        pages[name] = f"{name}/index.html"
for name in sorted(os.listdir(os.path.join(out_dir, "portfolio"))):
    if os.path.isfile(os.path.join(out_dir, "portfolio", name, "index.html")):
        pages[f"portfolio-{name}"] = f"portfolio/{name}/index.html"

html = read("index.html")
bodies = "".join(
    f'<div data-page="{pid}"{"" if pid == "home" else " hidden"}>{main_of(read(f))}</div>' for pid, f in pages.items()
)
html = re.sub(r'(<main id="main"[^>]*>).*(</main>)', lambda m: m.group(1) + bodies + m.group(2), html, flags=re.S)

# Drop Next's scripts and preloads; keep the server-rendered markup.
html = re.sub(r"<script\b[^>]*>.*?</script>", "", html, flags=re.S)
html = re.sub(r'<link rel="preload"[^>]*/>', "", html)
html = re.sub(r'<link rel="icon"[^>]*/>', "", html)

# Framer Motion's server-rendered starting styles become CSS animations.
html = html.replace('style="clip-path:inset(0 0 100% 0)"', 'class="ds-develop"')
html = html.replace('style="transform:scale(1.08)"', 'class="ds-settle"')


# Inline the stylesheet with its fonts.
def inline_css(m):
    css_path = os.path.normpath(os.path.join(out_dir, m.group(1).lstrip("/")))
    css = open(css_path, encoding="utf-8").read()

    def font(u):
        f = os.path.normpath(os.path.join(os.path.dirname(css_path), u.group(1)))
        return "url(data:font/woff2;base64,%s)" % base64.b64encode(open(f, "rb").read()).decode()

    return "<style>%s</style>" % re.sub(r"url\(([^)]+?\.woff2)\)", font, css)


html = re.sub(r'<link rel="stylesheet" href="([^"]+)"[^>]*/>', inline_css, html)

# Photos: each file stored once in a JSON map; the script sets every src.
photos = {}


def photo_ref(m):
    path = m.group(1)
    key = photos.setdefault(path, "p%d" % len(photos))
    return 'data-photo="%s"' % key


html = re.sub(r'src="(/images/[^"]+)"', photo_ref, html)
html = re.sub(r'\s(srcSet|srcset)="[^"]*"', "", html)
html = html.replace('loading="lazy"', 'loading="eager"')
photo_data = {
    key: "data:image/jpeg;base64," + base64.b64encode(open(os.path.join(public, path.lstrip("/")), "rb").read()).decode()
    for path, key in photos.items()
}


# Internal links become hash routes.
def route(m):
    path, anchor = m.group(1), m.group(2)
    parts = [p for p in path.split("/") if p]
    pid = "-".join(parts) if parts else "home"
    if pid not in pages:
        return m.group(0)  # pages not built yet keep their address; clicks are ignored
    return 'href="#%s%s"' % (pid, "--" + anchor if anchor else "")


# "Book a session" links carry the package: /contact?package=id -> #contact--pkg-id
html = re.sub(
    r'href="/contact/?\?package=([a-z0-9\-]+)"',
    lambda m: 'href="#contact--pkg-%s"' % m.group(1) if "contact" in pages else m.group(0),
    html,
)
html = re.sub(r'href="(/[a-z0-9/\-]*?)/?(?:#([a-z0-9\-]+))?"', route, html)

css = """<style>
@keyframes ds-develop{from{clip-path:inset(0 0 100% 0)}to{clip-path:inset(0 0 0 0)}}
@keyframes ds-settle{from{transform:scale(1.08)}to{transform:scale(1)}}
.ds-develop{animation:ds-develop 1.4s cubic-bezier(.65,0,.15,1) both}
.ds-settle{animation:ds-settle 2.2s cubic-bezier(.2,.7,.1,1) both}
@media (prefers-reduced-motion:reduce){.ds-develop,.ds-settle{animation:none}}
#lb{margin:0;width:100%;max-width:none;height:100dvh;max-height:none;border:0;padding:0;background:#202020;color:#f5f1e9}
#lb[open]{display:grid;grid-template-rows:auto 1fr auto}
#lb::backdrop{background:#202020}
#lb .bar{display:flex;justify-content:space-between;align-items:center;gap:24px;padding:16px 24px;font-size:14px}
#lb .stage{position:relative;min-height:0;display:flex;align-items:center;justify-content:center;padding:0 72px}
#lb .stage img{max-width:100%;max-height:100%;object-fit:contain}
#lb .nav{position:absolute;top:0;bottom:0;width:64px;background:none;border:0;color:#f5f1e9;opacity:.7;cursor:pointer;font-size:28px}
#lb .nav:hover{opacity:1}
#lb .cap{font-family:var(--font-accent);font-style:italic;font-size:17px;color:#a49a8d}
#lb button.txt{background:none;border:0;color:inherit;font:inherit;cursor:pointer;padding:8px}
@media (max-width:640px){#lb .stage{padding:0 16px}#lb .nav{display:none}}
</style>"""
html = html.replace("</head>", css + "</head>", 1)

script = """<script id="photo-data" type="application/json">%s</script>
<script>{
const data = JSON.parse(document.getElementById('photo-data').textContent);
for (const img of document.querySelectorAll('img[data-photo]')) img.src = data[img.dataset.photo];

// Hash router
const pages = [...document.querySelectorAll('[data-page]')];
function show() {
  const [pid, anchor] = (location.hash.slice(1) || 'home').split('--');
  // A plain in-page anchor (e.g. #prints) keeps the current page.
  const inPage = !pages.some(p => p.dataset.page === pid) && document.getElementById(pid);
  const page = inPage ? pages.find(p => p.contains(inPage)) : (pages.find(p => p.dataset.page === pid) || pages[0]);
  for (const p of pages) p.hidden = p !== page;
  for (const a of document.querySelectorAll('header nav a')) {
    const id = a.getAttribute('href').slice(1);
    const on = id !== 'home' && (page.dataset.page === id || page.dataset.page.startsWith(id + '-'));
    if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  }
  if (anchor && anchor.startsWith('pkg-')) {
    const sel = document.getElementById('inquiry-service');
    if (sel) sel.value = anchor.slice(4);
  }
  const target = (anchor && !anchor.startsWith('pkg-') && document.getElementById(anchor)) || (!pages.some(p => p.dataset.page === pid) && document.getElementById(pid));
  if (target) target.scrollIntoView(); else window.scrollTo(0, 0);
  document.querySelector('header dialog')?.close();
}
addEventListener('hashchange', show); show();
for (const a of document.querySelectorAll('a[href^="/"]')) a.addEventListener('click', e => e.preventDefault());

// Mobile menu and the entrance replay
const menu = document.querySelector('header dialog');
for (const b of document.querySelectorAll('button')) {
  const t = b.textContent.trim();
  if (t === 'Menu') b.addEventListener('click', () => menu.showModal());
  if (t === 'Close' && b.closest('header')) b.addEventListener('click', () => menu.close());
}

// Contact form stand-in: checks the required fields, then shows the thank-you page.
// Nothing is sent from the preview; the live site sends through the server.
const form = document.querySelector('[data-page="contact"] form');
if (form) form.addEventListener('submit', e => {
  e.preventDefault();
  const val = id => (document.getElementById(id)?.value || '').trim();
  const problems = [];
  if (val('inquiry-name').length < 2) problems.push('your name');
  if (!/^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$/.test(val('inquiry-email'))) problems.push('a valid email');
  if (!val('inquiry-service')) problems.push('a service');
  if (val('inquiry-message').length < 20) problems.push('a project description of at least 20 characters');
  let note = form.querySelector('.pv-note');
  if (problems.length) {
    if (!note) { note = document.createElement('div'); note.className = 'pv-note'; note.setAttribute('role', 'alert');
      note.style.cssText = 'border-left:2px solid #9b2c1f;background:rgba(216,208,196,.4);padding:16px 20px;font-size:14px'; form.prepend(note); }
    note.textContent = 'Please add ' + problems.join(', ') + '.';
    return;
  }
  note?.remove(); form.reset(); location.hash = '#thank-you';
});

// Lightbox stand-in
const lb = document.createElement('dialog'); lb.id = 'lb';
lb.innerHTML = '<div class="bar"><p><span class="t"></span> <span class="n" style="margin-left:16px;color:#a49a8d"></span></p><button class="txt" type="button">Close</button></div><div class="stage"><button class="nav" style="left:0" aria-label="Previous photo">&#8249;</button><img alt=""><button class="nav" style="right:0" aria-label="Next photo">&#8250;</button></div><div class="bar"><p class="cap"></p></div>';
document.body.append(lb);
let list = [], at = 0, title = '';
function draw() {
  const b = list[at], img = b.querySelector('img');
  const view = lb.querySelector('.stage img');
  view.src = img ? img.src : ''; view.alt = b.dataset.alt; view.style.visibility = img ? 'visible' : 'hidden';
  lb.querySelector('.t').textContent = title;
  lb.querySelector('.n').textContent = list.length > 1 ? (at + 1) + ' of ' + list.length : '';
  lb.querySelector('.cap').textContent = b.dataset.alt;
  for (const n of lb.querySelectorAll('.nav')) n.hidden = list.length < 2;
}
const step = d => { at = (at + d + list.length) %% list.length; draw(); };
lb.querySelector('.txt').addEventListener('click', () => lb.close());
lb.querySelectorAll('.nav')[0].addEventListener('click', () => step(-1));
lb.querySelectorAll('.nav')[1].addEventListener('click', () => step(1));
lb.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight') step(1); else if (e.key === 'ArrowLeft') step(-1);
  else if (e.key === 'Home') { at = 0; draw(); } else if (e.key === 'End') { at = list.length - 1; draw(); }
});
for (const g of document.querySelectorAll('[data-gallery]')) {
  const buttons = [...g.querySelectorAll('button[data-index]')];
  for (const b of buttons) b.addEventListener('click', () => {
    list = buttons; at = +b.dataset.index;
    title = g.closest('section')?.querySelector('h2')?.textContent || '';
    draw(); lb.showModal();
  });
}
}</script>""" % json.dumps(photo_data)
html = html.replace("</body>", script + "</body>", 1)

html = html.replace(
    "</title>",
    '</title><meta name="claude:search" content="A website preview for a boutique photography studio, with a homepage, a portfolio with category filters, category galleries, a full-screen photo viewer, a services and pricing page, an about page and a contact form, in an ivory and charcoal editorial style."/>',
    1,
)

open(target, "w", encoding="utf-8").write(html)
print("snapshot: %d pages, %d photos, %d KB" % (len(pages), len(photos), len(html) // 1024))
