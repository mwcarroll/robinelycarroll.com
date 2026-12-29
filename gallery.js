const viewer = document.querySelector('dialog');
const items = [...document.querySelectorAll('.grid a')];
const photo = viewer.querySelector('img');
let current = 0;

function show(index) {
  // Moving back from the first work wraps to the last, and vice versa.
  current = (index + items.length) % items.length;
  const link = items[current];
  const thumb = link.querySelector('img');

  // Only the viewer uses the larger WebP. Both links point to the original file.
  photo.alt = thumb.alt;
  photo.src = link.dataset.preview || link.href;
  viewer.querySelector('#full').href = link.href;
  viewer.querySelector('#save').href = link.href;
  viewer.querySelector('#count').textContent = (current + 1) + ' / ' + items.length;
}

items.forEach((link, index) => {
  link.addEventListener('click', event => {
    // Let the browser handle modified clicks on the original artwork link.
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    show(index);
    viewer.showModal();
  });
});

// The dialog handles Escape and the close form. Arrow keys stay local to the viewer.
viewer.querySelector('#prev').onclick = () => show(current - 1);
viewer.querySelector('#next').onclick = () => show(current + 1);

viewer.onkeydown = event => {
  if (event.key === 'ArrowLeft') show(current - 1);
  if (event.key === 'ArrowRight') show(current + 1);
};
