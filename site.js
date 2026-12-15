// Each research theme links to a permanent, shareable subset of the paper list.
const topics = document.querySelector('.topics');
const topicButtons = [...topics.querySelectorAll('button')];
const publicationHeading = document.querySelector('#publication-title');
const publications = document.querySelector('#publications');

function showTopic(id) {
  for (const button of topicButtons) {
    const section = document.getElementById(button.getAttribute('aria-controls'));
    section.hidden = id !== section.id;
    button.setAttribute('aria-pressed', String(!section.hidden));
  }
}

function visitTopic(id, moveFocus) {
  if (!topicButtons.some(button => button.getAttribute('aria-controls') === id)) return;
  showTopic(id);
  if (moveFocus) publicationHeading.focus({preventScroll: true});
  publications.scrollIntoView({block:'start'});
}

topics.hidden = false;
showTopic('papers-memory');
for (const button of topicButtons) {
  button.addEventListener('click', () => {
    const id = button.getAttribute('aria-controls');
    showTopic(id);
    history.replaceState(null, '', '#' + id);
  });
}

for (const link of document.querySelectorAll('.read')) {
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (location.hash !== link.hash) history.pushState(null, '', link.hash);
    visitTopic(link.hash.slice(1), true);
  });
}
window.addEventListener('hashchange', () => visitTopic(location.hash.slice(1), false));
if (location.hash.startsWith('#papers-')) {
  window.addEventListener('load', () => visitTopic(location.hash.slice(1), false));
}

const figures = {
  memory: {
    id:'2510.06333', page:4, credit:'T. Iadecola',
    caption:'Each row tracks the magnetization of one site in a 24-site spin chain. Time runs from left to right. The chain is confined to a sector of Hilbert space that breaks translation symmetry. Even and odd sites retain different magnetizations long after the initial pattern fades.'
  },
  feedback: {
    id:'2207.12415', page:2, credit:'T. Iadecola, S. Ganeshan, J. H. Pixley, and J. H. Wilson',
    caption:'Time runs upward in each panel. As the probability of applying feedback increases from left to right, entanglement (brighter colors) gives way to a controlled state. At the transition, the boundary between the two regions wanders like a random walker.'
  },
  simulation: {
    id:'2501.04688', page:2, credit:'F. Jin et al.',
    caption:'On this superconducting processor, 100 of the 125 qubits form a single chain. The dark blue sites mark the ends of the chain. With alternating coupling strengths, the edge modes can retain quantum information even as thermal excitations travel through the chain.'
  },
  topology: {
    id:'1907.03208', page:16, credit:'J. Noh et al.',
    caption:'Light emerging from an array of optical waveguides after braiding two vortices. Most of the light stays near the cores of the vortices, visible as two bright spots, while the remainder spreads through the array.'
  }
};

const viewer = document.querySelector('#figure-viewer');
const source = document.querySelector('#source');
const image = viewer.querySelector('img');
for (const button of document.querySelectorAll('.illustration')) {
  button.addEventListener('click', () => {
    const key = button.dataset.image;
    const figure = figures[key];
    const heading = button.closest('article').querySelector('h3').textContent;
    viewer.querySelector('#figure-title').textContent = heading;
    viewer.querySelector('#caption').textContent = figure.caption;
    image.src = 'assets/' + key + '-figure.webp';
    image.alt = button.querySelector('img').alt;
    source.href = 'https://arxiv.org/pdf/' + figure.id + '#page=' + figure.page;
    source.textContent = figure.credit + ' · arXiv:' + figure.id;
    viewer.showModal();
  });
}
viewer.querySelector('.close').addEventListener('click', () => viewer.close());
viewer.addEventListener('click', event => {
  const bounds = viewer.getBoundingClientRect();
  if (event.target === viewer && (event.clientX < bounds.left || event.clientX > bounds.right ||
      event.clientY < bounds.top || event.clientY > bounds.bottom)) viewer.close();
});
