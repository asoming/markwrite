const image = document.querySelector('#app-image');
const imageLink = document.querySelector('#app-image-link');
const caption = document.querySelector('#shot-caption');
const buttons = [...document.querySelectorAll('[data-shot]')];
buttons.forEach((button) => button.addEventListener('click', () => {
  image.src = button.dataset.shot;
  image.alt = button.dataset.alt;
  imageLink.href = button.dataset.shot;
  imageLink.setAttribute('aria-label', button.dataset.alt);
  caption.textContent = button.dataset.caption;
  buttons.forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
}));

const video = document.querySelector('#demo-video');
const chapters = [...document.querySelectorAll('[data-time]')];
let pendingChapter = null;
video.addEventListener('loadedmetadata', () => {
  if (pendingChapter !== null) {
    video.currentTime = pendingChapter;
    pendingChapter = null;
  }
});
chapters.forEach((button) => button.addEventListener('click', () => {
  const time = Number(button.dataset.time);
  if (video.readyState === 0) pendingChapter = time;
  else video.currentTime = time;
  video.play().catch(() => video.focus());
}));
video.addEventListener('timeupdate', () => {
  const current = chapters.findLast((button) => video.currentTime >= Number(button.dataset.time));
  chapters.forEach((button) => button.setAttribute('aria-pressed', String(button === current)));
});
