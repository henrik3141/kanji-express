import katex from './vendor/katex/katex.js';

// Same notation as Linear Algebra I & II, version 24.
const macros = {
  '\\R':'\\mathbb{R}', '\\0':'\\mathbf{0}', '\\norm':'\\left\\lVert #1\\right\\rVert',
  '\\spa':'\\operatorname{span}', '\\im':'\\operatorname{im}', '\\rk':'\\operatorname{rk}',
  '\\rot':'\\operatorname{rot}', '\\id':'\\operatorname{id}', '\\rref':'\\operatorname{rref}',
};

const pdf = 'https://www.henrikbachmann.com/uploads/7/7/6/3/77634444/linearalgebra_v24.pdf';
export function pageLink(reference) {
  // The cover is unnumbered. Printed page 1 is page 2 in a PDF viewer.
  const match = reference.match(/\bpp?\.\s*(\d+)/);
  return match ? pdf+'#page='+(Number(match[1])+1) : pdf;
}

// Only the local course data contains TeX. Escape all surrounding prose.
export function typeset(text) {
  let result = '', pos = 0;
  const escape = value => value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  for (const match of text.matchAll(/(\${1,2})([^$]+?)\1/g)) {
    result += escape(text.slice(pos,match.index));
    const displayMode = match[1] === '$$';
    const html = katex.renderToString(match[2], {
      displayMode, macros: {...macros}, throwOnError:true, strict:'error', trust:false,
    });
    result += displayMode ? '<span class="equation">'+html+'</span>' : html;
    pos = match.index+match[0].length;
  }
  return result+escape(text.slice(pos));
}

function reference(label) {
  return `<a class="citation" href="${pageLink(label)}" target="_blank" rel="noopener" title="Open the lecture notes at this page">${label}<span aria-hidden="true">↗</span></a>`;
}

export function lecture(math) {
  return `<section class="lecture" aria-label="Linear Algebra I lecture notes, version 24">
    <div class="definition">
      ${reference(math.ref)}
      <div>${typeset(math.definition)}</div>
    </div>
    <div class="worked">
      ${reference(math.exampleRef)}
      <div>${typeset(math.example)}</div>
    </div>
  </section>`;
}
