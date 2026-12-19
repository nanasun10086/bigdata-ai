/* ============================================================
   WELCOME TO MY MOON — 交互脚本
   功能：分类筛选 / 滚动动画 / 便签按钮 / 详情弹窗 / 手机菜单
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- 1. 滚动出现动画 ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* ---------- 2. 作品分类筛选 ---------- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      filterBtns.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');

      projectCards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('is-hidden', !match);
        if (match) {
          // 重新触发一次出现动画
          card.classList.remove('is-visible');
          requestAnimationFrame(() => card.classList.add('is-visible'));
        }
      });
    });
  });

  /* ---------- 3. 弹窗 ---------- */
  const modal = document.getElementById('modal');
  const modalTitle = document.getElementById('modalTitle');
  const modalBody = document.getElementById('modalBody');

  function openModal(title, html, isVideo) {
    modalTitle.textContent = title;
    modalBody.innerHTML = html;
    const card = modal.querySelector('.modal-card');
    card.classList.toggle('video-modal', !!isVideo);
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    // 关闭时暂停并移除视频，避免后台继续播放/占用资源
    const v = modalBody.querySelector('video');
    if (v) { v.pause(); v.removeAttribute('src'); v.load(); }
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-close]').forEach((el) => {
    el.addEventListener('click', closeModal);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  /* ---------- 4. 技能气泡 ---------- */
  const skills = [
    '新闻采访', '新闻写作', '非虚构写作', '内容策划', '文案编辑',
    '融媒体制作', '互动 H5', '视频剪辑', '视觉排版', '图片处理',
    '社交媒体运营', '基础数据分析'
  ];

  /* ---------- 5. 便签按钮 ---------- */
  document.querySelectorAll('.sticky-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const action = btn.dataset.action;

      if (action === 'resume') {
        openModal('Resume · 简历入口', `
          <p>这里以后放你的简历链接或 PDF。</p>
          <p>替换方法：把按钮 <code>data-action="resume"</code> 的逻辑改成跳转到你的简历地址；或者直接把 button 换成 <code>&lt;a href="你的简历链接" target="_blank"&gt;</code>。</p>
          <p>现在先占位，不放真实信息。</p>
        `);
      }

      if (action === 'demo') {
        document.getElementById('projects').scrollIntoView({ behavior: 'smooth' });
      }

      if (action === 'skills') {
        const bubbles = skills.map((s) => `<span class="bubble">${s}</span>`).join('');
        openModal('Skills · 技能气泡', `
          <p>这些是可以点击替换的技能标签，按你自己的情况改 script.js 里的 skills 数组就行。</p>
          <div class="bubble-wrap">${bubbles}</div>
        `);
      }
    });
  });

  /* ---------- 6. 视频作品播放 ---------- */
  function playVideo(card) {
    const btn = card.querySelector('.video-btn');
    if (!btn) return;
    const src = btn.dataset.video;
    const title = btn.dataset.title;
    const desc = btn.dataset.desc;
    openModal(title, `
      <p class="vm-desc">${desc}</p>
      <video class="video-player" src="${src}" controls autoplay playsinline preload="metadata"></video>
      <p class="video-note">视频已压缩为网页版，画质略低于原片</p>
    `, true);
  }

  document.querySelectorAll('.video-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      playVideo(btn.closest('.project-card'));
    });
  });

  // 点封面也能播放
  document.querySelectorAll('.project-cover').forEach((cover) => {
    cover.addEventListener('click', () => playVideo(cover.closest('.project-card')));
  });

  /* ---------- 7. 手机菜单 ---------- */
  const menuToggle = document.getElementById('menuToggle');
  const nav = document.getElementById('siteNav');

  menuToggle.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---------- 8. 轻提示 ---------- */
  const toast = document.getElementById('toast');
  let toastTimer;
  window.showToast = (msg) => {
    toast.textContent = msg;
    toast.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-show'), 2200);
  };

  /* ---------- 9. 年份 ---------- */
  document.getElementById('year').textContent = new Date().getFullYear();

  /* ---------- 10. More 按钮提示 ---------- */
  document.getElementById('moreBtn').addEventListener('click', (e) => {
    // 保持锚点跳转，同时给个轻提示
    showToast('作品区在上方，已经帮你跳过去啦');
  });

});
