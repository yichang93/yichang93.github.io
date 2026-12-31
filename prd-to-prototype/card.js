// The published homepage is a compiled app. Mount only in its project grid.
(() => {
  const route = "#/case-studies/prd-to-prototype";
  const root = document.querySelector("#root");
  function mount() {
    if (location.hash === route) {
      location.replace("/prd-to-prototype/");
      return;
    }
    const grid = root
      .querySelector('a[href="#/case-studies/vibe-coding"]')
      ?.closest(".grid");
    if (!grid || grid.querySelector("#prd-project")) return;
    const link = document.createElement("a");
    link.className = "group";
    link.id = "prd-project";
    link.href = "/prd-to-prototype/";
    link.setAttribute(
      "aria-label",
      "From PRD to Prototype interactive case study",
    );
    link.innerHTML = `<style>
    #prd-project{grid-column:1/-1;position:relative;display:flex;overflow:hidden;align-items:center;min-height:190px;border-radius:24px;background:radial-gradient(ellipse at 80% 140%,#74d9bb,transparent 58%),linear-gradient(110deg,#052d32,#15776e);color:white;padding:32px}
    #prd-project .project-arrow{background:rgba(255,255,255,.88)}
    #prd-project:hover .project-arrow{background:rgba(0,0,0,.46)}
    #prd-project strong{font-size:clamp(23px,3vw,38px);letter-spacing:-.045em;line-height:1.1;display:block;margin:6px 0}
    #prd-project small{font-size:14px;color:#cdf4e9}
    #prd-project .demo-label{display:inline-flex;align-items:center;gap:5px}
    #prd-project img{position:absolute;left:55%;top:12%;width:44%;transform:rotate(-6deg);transition:transform .35s}
    #prd-project:hover img{transform:rotate(-3deg) translateY(-4%)}
    @media(max-width:700px){#prd-project{align-items:start;min-height:246px;padding:22px}#prd-project img{top:49%;width:84%;left:10%}}
    </style><div><small>AI product design</small><strong>From PRD to Prototype</strong><small class="demo-label">Try the interactive demo <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></small></div><img alt="" src="/prd-to-prototype/card.svg"><div aria-hidden="true" class="project-arrow absolute right-4 top-4 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-neutral-600/10 backdrop-blur-md transition-all duration-300 ease-out group-hover:rotate-45 group-hover:bg-white/20"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-up-right text-neutral-600 transition-colors duration-300 group-hover:text-white"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg></div>`;
    grid.insertBefore(link, grid.children[4] || null);
  }
  window.addEventListener("hashchange", mount);
  new MutationObserver(mount).observe(root, { childList: true, subtree: true });
  mount();
})();
