/* ============================================================
   GTSWN Wiki - 公共脚本
   功能：语言切换 / 返回顶部 / 侧边栏高亮 / 图片灯箱 / 面包屑高亮
   版本：v1.5.13
   ============================================================ */

(function () {
  'use strict';

  /* ---------- 工具函数 ---------- */

  // 安全选择器
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  // localStorage 安全访问（隐私模式可能抛错）
  const store = {
    get(key, fallback = null) {
      try { return localStorage.getItem(key) ?? fallback; }
      catch (e) { return fallback; }
    },
    set(key, val) {
      try { localStorage.setItem(key, val); }
      catch (e) { /* 忽略写入失败 */ }
    }
  };

  /* ============================================================
     1. 语言切换：CN / EN
     ============================================================ */
  function initLangSwitch() {
    const switcher = $('.lang-switch');
    if (!switcher) return;

    const buttons = $$('button', switcher);
    const cnBlocks = $$('[data-lang="cn"]');
    const enBlocks = $$('[data-lang="en"]');

    // 读取记忆的语言，默认 CN
    const saved = store.get('gtswn-wiki-lang', 'cn');
    applyLang(saved);

    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        const lang = btn.dataset.lang;
        applyLang(lang);
        store.set('gtswn-wiki-lang', lang);
      });
    });

    function applyLang(lang) {
      // 更新按钮状态
      buttons.forEach(b => {
        b.classList.toggle('active', b.dataset.lang === lang);
      });
      // 切换内容显示
      if (lang === 'en') {
        cnBlocks.forEach(el => el.classList.add('hidden-lang'));
        enBlocks.forEach(el => el.classList.remove('hidden-lang'));
      } else {
        // 默认 CN
        enBlocks.forEach(el => el.classList.add('hidden-lang'));
        cnBlocks.forEach(el => el.classList.remove('hidden-lang'));
      }
    }
  }

  /* ============================================================
     2. 返回顶部按钮
     ============================================================ */
  function initBackToTop() {
    const btn = $('.back-to-top');
    if (!btn) return;

    const onScroll = () => {
      if (window.scrollY > 300) {
        btn.classList.add('visible');
      } else {
        btn.classList.remove('visible');
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });

    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    onScroll();
  }

  /* ============================================================
     3. 侧边栏目录高亮：IntersectionObserver 监听章节
     ============================================================ */
  function initSidebarHighlight() {
    const sidebar = $('.sidebar');
    if (!sidebar) return;

    const links = $$('a[href^="#"]', sidebar);
    if (links.length === 0) return;

    // 收集对应的章节元素
    const sections = [];
    links.forEach(link => {
      const id = decodeURIComponent(link.getAttribute('href').slice(1));
      const target = document.getElementById(id);
      if (target) {
        sections.push({ link, target, id });
      }
    });

    if (sections.length === 0) return;

    // 不支持 IntersectionObserver 时降级为 scroll 监听
    if (!('IntersectionObserver' in window)) {
      const fallback = () => {
        const scrollPos = window.scrollY + 100;
        let current = sections[0];
        for (const s of sections) {
          if (s.target.offsetTop <= scrollPos) current = s;
        }
        sections.forEach(s => s.link.classList.toggle('active', s === current));
      };
      window.addEventListener('scroll', fallback, { passive: true });
      fallback();
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          sections.forEach(s => {
            s.link.classList.toggle('active', s.id === id);
          });
        }
      });
    }, {
      // 顶部偏移：考虑固定导航栏
      rootMargin: '-80px 0px -70% 0px',
      threshold: 0
    });

    sections.forEach(s => observer.observe(s.target));
  }

  /* ============================================================
     4. 图片灯箱：点击图片弹出大图
     ============================================================ */
  function initLightbox() {
    // 创建灯箱容器（仅一次）
    let lightbox = $('#gtswn-lightbox');
    if (!lightbox) {
      lightbox = document.createElement('div');
      lightbox.id = 'gtswn-lightbox';
      lightbox.className = 'lightbox';
      lightbox.innerHTML = '<img alt="预览大图" />';
      document.body.appendChild(lightbox);
    }

    const lbImg = $('img', lightbox);

    // 点击内容区内的图片（排除灯箱自身）
    const contentArea = $('.main-content') || document.body;
    const imgs = $$('img', contentArea).filter(img => !lightbox.contains(img));

    imgs.forEach(img => {
      img.addEventListener('click', () => {
        lbImg.src = img.src;
        lbImg.alt = img.alt || '预览大图';
        lightbox.classList.add('open');
        document.body.style.overflow = 'hidden';
      });
    });

    // 点击遮罩关闭
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox || e.target === lbImg) {
        closeLightbox();
      }
    });

    // ESC 关闭
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lightbox.classList.contains('open')) {
        closeLightbox();
      }
    });

    function closeLightbox() {
      lightbox.classList.remove('open');
      document.body.style.overflow = '';
    }
  }

  /* ============================================================
     5. 面包屑导航：根据当前页面高亮对应卡片
     ============================================================ */
  function initBreadcrumbHighlight() {
    // 仅在 index 页面生效（页面包含 .card-grid）
    const grid = $('.card-grid');
    if (!grid) return;

    // 获取当前页面文件名（如 01_wireless_energy_monitor_CN.html）
    const path = window.location.pathname;
    const fileName = path.substring(path.lastIndexOf('/') + 1);

    // 仅当跳转自子页面时通过 referrer 高亮，否则不做处理
    if (!fileName || fileName === '' || fileName === 'index.html') {
      // 在首页本身：根据 URL hash 高亮对应卡片
      if (window.location.hash) {
        const hash = window.location.hash.slice(1);
        const target = $(`[data-card-id="${hash}"]`);
        if (target) target.classList.add('current');
      }
      return;
    }

    // 在子页面：根据文件名匹配卡片
    $$('.card', grid).forEach(card => {
      const href = card.getAttribute('href') || '';
      if (href === fileName) {
        card.classList.add('current');
      }
    });
  }

  /* ============================================================
     初始化入口
     ============================================================ */
  function init() {
    initLangSwitch();
    initBackToTop();
    initSidebarHighlight();
    initLightbox();
    initBreadcrumbHighlight();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
