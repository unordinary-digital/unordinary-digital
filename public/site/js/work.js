function WorkCard({
  p,
  i
}) {
  return React.createElement("a", {
    className: "post-card work-card",
    href: projectUrl(p),
    "data-transition": true,
    "data-reveal": true,
    style: {
      transitionDelay: i * .08 + 's'
    }
  }, React.createElement("span", {
    className: "post-card-img"
  }, React.createElement("img", {
    src: p.cover,
    alt: p.coverAlt,
    loading: "lazy",
    decoding: "async"
  })), React.createElement("span", {
    className: "post-meta"
  }, p.client, " \xB7 ", p.services.join(', ')), React.createElement("span", {
    className: "post-card-t"
  }, p.title), React.createElement("span", {
    className: "post-card-x"
  }, p.summary), React.createElement("span", {
    className: "tlink"
  }, "See the project"));
}
function Work() {
  return React.createElement(Page, {
    current: "work.html"
  }, React.createElement(Hero, {
    eyebrow: "Our work",
    short: true,
    cta: false,
    title: "Our work.",
    sub: "Brands, websites and video we've made for businesses in Liverpool and beyond."
  }), React.createElement("section", {
    className: "post-grid work-grid"
  }, PROJECTS.map((p, i) => React.createElement(WorkCard, {
    key: p.slug,
    p: p,
    i: i
  }))), React.createElement(Finale, {
    title: "Want to be next?",
    body: "Tell us what you need and we'll send a straight answer and a price."
  }));
}
mount(React.createElement(Work, null));
