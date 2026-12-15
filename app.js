(() => {
  const root = document.documentElement;
  const locales = {
    zh: {
      title: '松果快传｜家庭照片 NAS 与无线传输',
      description: '手机照片无线备份到家庭 NAS、电脑、WebDAV、SFTP、S3 等存储；手机与 iPad 直接互传，整理家庭照片库并使用桌面图片工具。',
      ogTitle: '松果快传｜家庭照片 NAS 与无线传输',
      ogDescription: '手机照片备份到家庭 NAS 和多种存储；在手机、iPad 与电脑之间无线互传，整理家庭照片库。',
      skip: '跳到正文', skipHref: '#main-zh', locale: '.locale-zh', nav: '.nav-zh', lang: 'zh-CN', top: '#top-zh',
    },
    en: {
      title: 'Songuo Photo Sync | Family Photo NAS & Wireless Transfer',
      description: 'Back up phone photos to a home NAS, computer, WebDAV, SFTP, S3, and more. Transfer between phones, iPad, and desktop; organize a family photo library and use desktop image tools.',
      ogTitle: 'Songuo Photo Sync | Family Photo NAS & Wireless Transfer',
      ogDescription: 'Back up phone photos to a home NAS and multiple destinations. Transfer between phones, iPad, and desktop, then organize the family library.',
      skip: 'Skip to content', skipHref: '#main-en', locale: '.locale-en', nav: '.nav-en', lang: 'en', top: '#top-en',
    },
  };
  const skipLink = document.querySelector('.skip-link');
  const metaDescription = document.querySelector('meta[name="description"]');
  const ogTitle = document.querySelector('meta[property="og:title"]');
  const ogDescription = document.querySelector('meta[property="og:description"]');

  function setLanguage(language) {
    const active = locales[language] ? language : 'zh';
    const copy = locales[active];
    root.lang = copy.lang;
    document.querySelectorAll('.locale').forEach((section) => {
      section.hidden = !section.matches(copy.locale);
    });
    document.querySelectorAll('.nav-links').forEach((nav) => {
      nav.hidden = !nav.matches(copy.nav);
    });
    document.querySelectorAll('.cta-zh, .cta-en').forEach((cta) => {
      cta.hidden = !cta.classList.contains(active === 'zh' ? 'cta-zh' : 'cta-en');
    });
    document.querySelectorAll('.brand-copy-zh, .brand-copy-en').forEach((copyNode) => {
      copyNode.hidden = !copyNode.classList.contains(active === 'zh' ? 'brand-copy-zh' : 'brand-copy-en');
    });
    document.querySelectorAll('[data-set-lang]').forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.setLang === active));
    });
    document.querySelectorAll('.brand').forEach((brand) => {
      brand.href = copy.top;
      brand.setAttribute('aria-label', active === 'zh' ? '松果快传首页' : 'Songuo Photo Sync home');
    });
    skipLink.href = copy.skipHref;
    skipLink.textContent = copy.skip;
    document.title = copy.title;
    metaDescription?.setAttribute('content', copy.description);
    ogTitle?.setAttribute('content', copy.ogTitle);
    ogDescription?.setAttribute('content', copy.ogDescription);
    try { localStorage.setItem('songuo-photo-sync-language', active); } catch { /* 隐私模式使用当前语言 */ }
  }

  document.querySelectorAll('[data-set-lang]').forEach((button) => {
    button.addEventListener('click', () => setLanguage(button.dataset.setLang));
  });
  let initialLanguage = 'zh';
  try { initialLanguage = localStorage.getItem('songuo-photo-sync-language') || 'zh'; } catch { /* 默认简体中文 */ }
  setLanguage(initialLanguage);
})();
