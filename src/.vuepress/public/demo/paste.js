/* 「粘贴时去掉格式」里的试玩框：复制一段带格式的字，⌘V 和 ⌥⇧⌘V 贴出来自己比。内容只在这一页里 */
(window.ccPaste = () => document.querySelectorAll('[data-tp][hidden]').forEach((r) => {
  const src = r.querySelector('.tp-s'), box = r.querySelector('.tp-e'), cp = r.querySelector('.tp-c'); let at = 0, plainKey = false;
  const esc = (t) => t.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  /* 贴进来的网页内容只留文字和几样看得见的样式，别的都不要 */
  const KEEP = ['color', 'background-color', 'font-weight', 'font-style', 'font-size', 'font-family', 'text-decoration-line'];
  const clean = (html) => { const d = new DOMParser().parseFromString(html, 'text/html'); let o = '';
    const go = (n, st) => { n.childNodes.forEach((c) => { if (c.nodeType === 3) { const t = c.data.replace(/\s+/g, ' '); if (t) { const s = KEEP.filter((k) => st[k] && !/url|expression/i.test(st[k])).map((k) => `${k}:${st[k]}`).join(';'); o += `<span style="${esc(s)}">${esc(t)}</span>`; } } else if (c.nodeType === 1 && !/^(SCRIPT|STYLE|TITLE|META|LINK)$/.test(c.tagName)) { const s = { ...st }; if (/^(B|STRONG|H\d)$/.test(c.tagName)) s['font-weight'] = '700'; if (/^(I|EM)$/.test(c.tagName)) s['font-style'] = 'italic'; KEEP.forEach((k) => { const v = c.style.getPropertyValue(k); if (v) s[k] = v; }); if (c.tagName === 'BR') o += '<br>'; else { if (/^(P|DIV|LI|H\d|TR)$/.test(c.tagName) && o) o += '<br>'; go(c, s); } } }); };
    go(d.body, {}); return o; };
  const put = (html, text) => { box.focus(); at = Date.now(); if (html) document.execCommand('insertHTML', false, html + '&nbsp;'); else document.execCommand('insertText', false, text + ' '); };
  const sample = (plain) => { box.focus(); const s = getSelection(); s.selectAllChildren(box); s.collapseToEnd(); put(plain ? '' : clean(src.innerHTML), src.textContent.trim()); };
  cp.addEventListener('click', () => { const s = getSelection(), g = document.createRange(); g.selectNodeContents(src); s.removeAllRanges(); s.addRange(g); document.execCommand('copy'); s.removeAllRanges(); cp.classList.add('ok'); box.focus(); setTimeout(() => cp.classList.remove('ok'), 1600); });
  box.addEventListener('paste', (v) => { v.preventDefault(); const h = plainKey ? '' : v.clipboardData.getData('text/html'), t = v.clipboardData.getData('text/plain'); const c = h && clean(h); if (c || t) put(c, t); });
  box.addEventListener('keydown', (v) => { if (v.code !== 'KeyV' || !(v.metaKey || v.ctrlKey)) return; plainKey = v.shiftKey; const t = Date.now(); setTimeout(() => { if (plainKey && at < t) sample(true); plainKey = false; }, 220); /* 有的浏览器不认 ⌥⇧⌘V */ });
  box.addEventListener('drop', (v) => v.preventDefault());
  r.querySelectorAll('[data-m]').forEach((b) => b.addEventListener('click', () => (b.dataset.m === 'x' ? (box.textContent = '', box.focus()) : sample(b.dataset.m === 'plain'))));
  r.hidden = false;
}))();
