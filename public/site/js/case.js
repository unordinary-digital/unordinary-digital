// Renders a case study page from PROJECTS (site/js/projects.js), using the
// slug in #root's data-project attribute.
const CASE = PROJECTS.find(p => p.slug === document.getElementById('root').dataset.project);
const Fig = ({
  src,
  alt,
  className,
  delay,
  ratio
}) => React.createElement("figure", {
  className: 'case-fig' + (className ? ' ' + className : ''),
  "data-reveal": true,
  style: {
    transitionDelay: delay,
    '--r': ratio
  }
}, React.createElement("img", {
  src: src,
  alt: alt,
  loading: "lazy",
  decoding: "async"
}));
function Case() {
  const p = CASE;
  return React.createElement(Page, {
    current: "work.html"
  }, React.createElement("header", {
    className: "post-head case-head wrap"
  }, React.createElement("p", {
    className: "eyebrow",
    "data-reveal": true
  }, React.createElement("a", {
    href: "/work/",
    "data-transition": true
  }, "Our work")), React.createElement("h1", {
    className: "post-title",
    "data-split": true
  }, React.createElement(Dot, null, p.name || p.client)), React.createElement("p", {
    className: "case-lead",
    "data-reveal": true,
    style: {
      transitionDelay: '.4s'
    }
  }, p.summary), React.createElement("dl", {
    className: "case-meta",
    "data-reveal": true,
    style: {
      transitionDelay: '.5s'
    }
  }, [['Client', p.client], ['What we did', p.services.join(', ')], ['Where', p.location], ['Year', p.year]].map(([k, v]) => React.createElement("div", {
    key: k
  }, React.createElement("dt", null, k), React.createElement("dd", null, v))))), React.createElement("div", {
    className: "wrap"
  }, React.createElement(Fig, {
    src: p.cover,
    alt: p.coverAlt,
    className: "case-cover"
  })), React.createElement(TextSec, {
    label: "The brief",
    title: p.title,
    paras: p.brief
  }), React.createElement("section", {
    className: "sec panel"
  }, React.createElement(SecHead, {
    label: "The logo",
    title: p.logo.title
  }), React.createElement("p", {
    className: "case-text wrap",
    "data-reveal": true
  }, p.logo.text), React.createElement("div", {
    className: "case-two wrap"
  }, p.logo.images.map(([src, alt, ratio], i) => React.createElement(Fig, {
    key: src,
    src: src,
    alt: alt,
    ratio: ratio,
    delay: i * .1 + 's'
  }))), React.createElement("div", {
    className: "wrap"
  }, React.createElement(Fig, {
    src: p.logo.suite[0],
    alt: p.logo.suite[1]
  }))), React.createElement("section", {
    className: "sec"
  }, React.createElement(SecHead, {
    label: "Colour",
    title: "Five colours, one line."
  }), React.createElement("div", {
    className: "case-palette wrap"
  }, p.palette.map(([name, hex, ink], i) => React.createElement("div", {
    key: hex,
    className: "case-swatch",
    "data-reveal": true,
    style: {
      background: hex,
      color: ink,
      transitionDelay: i * .08 + 's'
    }
  }, React.createElement("strong", null, name), React.createElement("span", null, hex))))), React.createElement("section", {
    className: "sec panel"
  }, React.createElement(SecHead, {
    label: "The website",
    title: p.site.title
  }), React.createElement("p", {
    className: "case-text wrap",
    "data-reveal": true
  }, p.site.text), React.createElement("div", {
    className: "wrap"
  }, React.createElement("div", {
    className: "case-browser",
    "data-reveal": true
  }, React.createElement("div", {
    className: "case-browser-bar",
    "aria-hidden": "true"
  }, React.createElement("i", null), React.createElement("i", null), React.createElement("i", null)), React.createElement("img", {
    src: p.site.image[0],
    alt: p.site.image[1],
    loading: "lazy",
    decoding: "async"
  })))), React.createElement("section", {
    className: "sec"
  }, React.createElement(SecHead, {
    label: "What we did",
    title: "The finished set."
  }), React.createElement(Rows, {
    items: p.did
  })), React.createElement(Finale, {
    title: "Want something like this?",
    body: "Tell us about your business and we'll send a straight answer and a price."
  }));
}
mount(React.createElement(Case, null));
