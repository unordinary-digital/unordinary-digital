// Case studies, newest first. Each project also has its own page at
// work/<slug>.html, which sets data-project="<slug>" on #root.
// Images live in site/img/work/<slug>/.
const PROJECTS = [{
  slug: 'the-coffee-station',
  client: 'The Coffee Station',
  name: 'The Coffee Station (concept)',
  title: 'A proper brew on Rose Lane.',
  summary: 'A logo, brand colours and a homepage for a neighbourhood coffee shop in Liverpool.',
  services: ['Logo', 'Brand identity', 'Website'],
  location: 'Liverpool',
  year: '2026',
  cover: 'site/img/work/the-coffee-station/01-hero.webp',
  coverAlt: 'The Coffee Station homepage, with the headline "Your stop for a proper brew" next to a loyalty card',
  brief: ["The Coffee Station is a neighbourhood coffee shop on Rose Lane. Regulars known by name, dogs welcome, ten stamps for a free brew. It needed a look that felt as friendly as the shop, and a website that answers the questions people actually ask: what's on the menu, when are you open and where are you.", "We built the brand around the name. A station sign gave us the shape of the logo, and old railway colours gave us the palette: a deep green, a warm cream, signal red and mustard."],
  logo: {
    title: 'Built like a station sign.',
    text: "A bold, condensed wordmark in a rounded frame, like the signs on a platform. There's a primary version for cream, a reversed one for green, a TCS monogram for small spaces and a steaming cup icon for social and stamps.",
    images: [['site/img/work/the-coffee-station/logo-primary.webp', 'The Coffee Station logo in railway green on warm cream', 1276 / 844], ['site/img/work/the-coffee-station/logo-reversed.webp', 'The Coffee Station logo reversed, in cream on railway green', 1012 / 844]],
    suite: ['site/img/work/the-coffee-station/02-logo-suite.webp', 'The full logo suite: primary and reversed logos, the TCS monogram, the cup icon and the five brand colours']
  },
  palette: [['Warm cream', '#F2E6D0', '#1E1B18'], ['Railway green', '#1F4D3A', '#F2E6D0'], ['Signal red', '#D9432F', '#F2E6D0'], ['Mustard', '#E8A93A', '#1E1B18'], ['Ink', '#1E1B18', '#F2E6D0']],
  site: {
    title: 'Everything from the counter.',
    text: 'One page that does the job: a warm hello, the full menu with prices, why people come back, and opening hours with directions. The loyalty card in the hero brings the ten-stamp offer front and centre.',
    image: ['site/img/work/the-coffee-station/homepage.webp', 'The full Coffee Station homepage: hero, menu, "Everyone is welcome here" and find us sections']
  },
  did: [['Logo suite', 'Primary, reversed, monogram and a one-colour icon, ready for signs, cups and social.'], ['Brand colours', 'Five colours taken from old railway signage, with clear rules for which goes where.'], ['Homepage', 'Menu, opening hours, directions and the loyalty offer, on one page that works on a phone.']]
}];
const projectUrl = p => '/work/' + p.slug;
Object.assign(window, {
  PROJECTS,
  projectUrl
});
