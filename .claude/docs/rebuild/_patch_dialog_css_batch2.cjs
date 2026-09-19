const fs = require('fs');
const path = require('path');
const root = 'uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view';
const patches = [
  ['fov/001/b', 'fov001.b.style.css', '.fov001-b-page'],
  ['frp/002/b', 'frp002.b.style.css', '.frp002-b-page'],
  ['frp/003/b', 'frp003.b.style.css', '.frp003-b-page'],
  ['frs/001/b', 'frs001.b.style.css', '.frs001-b-page'],
  ['frs/001/c', 'frs001.c.style.css', '.frs001-c-page'],
  ['frs/004/b', 'frs004.b.style.css', '.frs004-b-page'],
  ['fse/002/b', 'fse002.b.style.css', '.fse002-b-page'],
  ['fst/001/b', 'fst001.b.style.css', '.fst001-b-page'],
  ['fst/002/b', 'fst002.b.style.css', '.fst002-b-page'],
  ['fst/002/c', 'fst002.c.style.css', '.fst002-c-page'],
];

function banner(cls) {
  return (
    cls +
    ' {\n    width: 100%;\n    max-width: none;\n    box-sizing: border-box;\n}\n\n'
  );
}

for (const [dir, file, cls] of patches) {
  const p = path.join(root, ...dir.split('/'), file);
  let css = fs.readFileSync(p, 'utf8');
  if (css.includes(cls + '{') || css.includes(cls + ' {')) {
    console.log('skip', dir);
    continue;
  }
  css =
    banner(cls) +
    css
      .replace(/margin-bottom:\s*20px/g, 'margin-bottom: 10px')
      .replace(/gap:\s*var\(--uk-app-gap-xs,\s*8px\)/g, 'gap: 10px');
  fs.writeFileSync(p, css);
  console.log('patched', dir);
}
