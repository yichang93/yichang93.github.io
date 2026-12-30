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
    link.id = "prd-project";
    link.href = "/prd-to-prototype/";
    link.setAttribute(
      "aria-label",
      "From PRD to Prototype interactive case study",
    );
    link.innerHTML = `<style>
    #prd-project{grid-column:1/-1;position:relative;display:flex;overflow:hidden;align-items:center;min-height:190px;border-radius:24px;background:radial-gradient(ellipse at 80% 140%,#74d9bb,transparent 58%),linear-gradient(110deg,#052d32,#15776e);color:white;padding:32px}
    #prd-project strong{font-size:clamp(23px,3vw,38px);letter-spacing:-.045em;line-height:1.1;display:block;margin:6px 0}
    #prd-project small{font-size:14px;color:#cdf4e9}
    #prd-project i{position:absolute;top:16px;right:16px;border-radius:50%;font:20px/32px sans-serif;text-align:center;width:32px;background:#ffffff33}
    #prd-project img{position:absolute;left:55%;top:12%;width:44%;transform:rotate(-6deg);transition:transform .35s}
    #prd-project:hover img{transform:rotate(-3deg) translateY(-4%)}
    @media(max-width:700px){#prd-project{align-items:start;min-height:246px;padding:22px}#prd-project img{top:49%;width:84%;left:10%}}
    </style><div><small>AI product design</small><strong>From PRD to Prototype</strong><small>Try the interactive demo →</small></div><img alt="" src="/prd-to-prototype/card.svg"><i aria-hidden="true">↗</i>`;
    grid.insertBefore(link, grid.children[4] || null);
  }
  window.addEventListener("hashchange", mount);
  new MutationObserver(mount).observe(root, { childList: true, subtree: true });
  mount();
})();
