// 導覽選單
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.main-nav');
if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const opened = navigation.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(opened));
  });
  navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    navigation.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  }));
}

// 作品圖片檢視：圖片、名稱與作品介紹同步顯示
const lightbox = document.querySelector('.lightbox');
if (lightbox) {
  const links = Array.from(document.querySelectorAll('.lightbox-link'));
  const image = lightbox.querySelector('img');
  const title = lightbox.querySelector('figcaption strong');
  const description = lightbox.querySelector('figcaption span');
  let activeIndex = 0;

  function showWork(index) {
    if (!links.length) return;
    activeIndex = (index + links.length) % links.length;
    const link = links[activeIndex];
    image.src = link.href;
    image.alt = link.querySelector('img')?.alt || '';
    title.textContent = link.dataset.title || link.querySelector('img')?.alt || '作品';
    description.textContent = link.dataset.caption || '';
  }
  function closeWork() {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
  links.forEach((link, index) => link.addEventListener('click', event => {
    event.preventDefault();
    showWork(index);
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }));
  lightbox.querySelector('.lightbox-close')?.addEventListener('click', closeWork);
  lightbox.querySelector('.lightbox-prev')?.addEventListener('click', () => showWork(activeIndex - 1));
  lightbox.querySelector('.lightbox-next')?.addEventListener('click', () => showWork(activeIndex + 1));
  lightbox.addEventListener('click', event => { if (event.target === lightbox) closeWork(); });
  document.addEventListener('keydown', event => {
    if (!lightbox.classList.contains('open')) return;
    if (event.key === 'Escape') closeWork();
    if (event.key === 'ArrowLeft') showWork(activeIndex - 1);
    if (event.key === 'ArrowRight') showWork(activeIndex + 1);
  });
}

// 從其他頁面返回主頁錨點時，確保頁面定位到最上方
if (location.hash === '#top') {
  window.addEventListener('load', () => window.scrollTo({ top: 0, behavior: 'instant' }));
}
// 自動載入 videos 資料夾中的四個固定影片檔名；未放入的檔案只顯示精緻封面，不顯示錯誤播放器。
document.querySelectorAll('[data-video-card]').forEach(card => {
  const video = card.querySelector('video[data-video-src]');
  const frame = card.querySelector('.video-frame');
  if (!video || !frame) return;
  const source = video.dataset.videoSrc;
  fetch(source, { method: 'HEAD' }).then(response => {
    if (response.ok) {
      video.src = source;
      frame.classList.add('has-video');
      video.load();
    }
  }).catch(() => {});
});
