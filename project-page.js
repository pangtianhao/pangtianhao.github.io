(() => {
  const body = document.body;
  const projectId = body.dataset.project;
  const project = window.PTH_PROJECTS?.[projectId];

  if (!project) {
    document.body.innerHTML = "<main style='padding:40px;font-family:sans-serif'><h1>Project not found.</h1><a href='../index.html'>Back to works</a></main>";
    return;
  }

  body.dataset.titleZh = `${project.titleZh} — 庞天浩`;
  body.dataset.titleEn = `${project.titleEn} — Pang Tianhao`;
  document.title = body.dataset.titleZh;

  const gallery = Array.from({ length: Math.max(0, project.imageCount - 1) }, (_, position) => {
    const imageNumber = String(position + 2).padStart(2, "0");
    return `
      <figure class="gallery-item reveal cursor-open" data-lightbox>
        <img src="../assets/${projectId}/${imageNumber}.jpg" alt="${project.titleZh} 项目图片 ${imageNumber}" loading="lazy" />
      </figure>`;
  }).join("");

  const yearMeta = project.year
    ? `<div><dt data-zh="年份" data-en="Year">年份</dt><dd>${project.year}</dd></div>`
    : "";

  body.innerHTML = `
    <div class="cursor" aria-hidden="true"><span>OPEN</span></div>

    <header class="site-header">
      <a class="brand" href="../index.html" aria-label="庞天浩作品集首页">
        <span>PANG TIANHAO</span>
        <small data-zh="跨领域创意人" data-en="Cross-disciplinary Creative">跨领域创意人</small>
      </a>
      <div class="header-right">
        <nav class="primary-nav" aria-label="主要导航">
          <a class="is-active" href="../index.html#works" data-zh="作品" data-en="Works">作品</a>
          <a href="../about.html" data-zh="关于" data-en="About">关于</a>
          <a href="#contact" data-zh="联系" data-en="Contact">联系</a>
        </nav>
        <div class="language-switch" aria-label="语言切换">
          <button class="is-active" type="button" data-lang="zh" aria-pressed="true">中</button><span>/</span>
          <button type="button" data-lang="en" aria-pressed="false">EN</button>
        </div>
        <a class="monogram" href="../index.html" aria-label="PTH 标志">PTH</a>
      </div>
    </header>

    <main class="project-main">
      <figure class="project-hero reveal">
        <img src="../assets/${projectId}/01-cover.jpg" alt="${project.titleZh} 项目封面" />
      </figure>

      <section class="project-intro reveal">
        <div class="project-title">
          <p>SELECTED WORK</p>
          <h1 data-zh="${project.titleZh}" data-en="${project.titleEn}">${project.titleZh}</h1>
        </div>
        <dl class="project-meta">
          <div><dt data-zh="类别" data-en="Category">类别</dt><dd data-zh="${project.categoryZh}" data-en="${project.categoryEn}">${project.categoryZh}</dd></div>
          <div><dt data-zh="角色" data-en="Role">角色</dt><dd data-zh="${project.roleZh}" data-en="${project.roleEn}">${project.roleZh}</dd></div>
          ${yearMeta}
        </dl>
        <div class="project-summary">
          <p data-zh="${project.descriptionZh}" data-en="${project.descriptionEn}">${project.descriptionZh}</p>
        </div>
      </section>

      <section class="project-gallery" aria-label="项目图片">${gallery}</section>

      <nav class="project-pagination" aria-label="项目切换">
        <a href="${project.previous.href}"><span data-zh="${project.previous.labelZh}" data-en="${project.previous.labelEn}">${project.previous.labelZh}</span><strong>${project.previous.title}</strong></a>
        <a href="${project.next.href}"><span data-zh="${project.next.labelZh}" data-en="${project.next.labelEn}">${project.next.labelZh}</span><strong>${project.next.title}</strong></a>
      </nav>
    </main>

    <footer class="site-footer" id="contact">
      <div class="contact-block reveal">
        <p data-zh="合作、项目与新的可能" data-en="Collaborations, projects and new possibilities">合作、项目与新的可能</p>
        <a href="mailto:1156614601@qq.com">1156614601@qq.com</a>
        <span>SHAOXING, CHINA</span>
      </div>
      <div class="footer-bar">
        <nav class="footer-nav" aria-label="页脚导航">
          <a href="#top">TOP</a><span>/</span>
          <a class="is-active" href="../index.html#works">WORKS</a><span>/</span>
          <a href="../about.html">ABOUT</a><span>/</span>
          <a href="#contact">CONTACT</a>
        </nav>
        <a class="back-to-top" href="#top" aria-label="返回页面顶部">↑</a>
      </div>
    </footer>

    <dialog class="lightbox" aria-label="作品图片预览">
      <button class="lightbox__close" type="button" aria-label="关闭图片预览">CLOSE</button>
      <button class="lightbox__previous" type="button" aria-label="上一张图片">←</button>
      <img src="" alt="放大的项目图片" />
      <button class="lightbox__next" type="button" aria-label="下一张图片">→</button>
      <span class="lightbox__counter" aria-live="polite"></span>
    </dialog>`;
})();
