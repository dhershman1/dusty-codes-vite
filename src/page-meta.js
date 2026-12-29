// Shared by the router (in the browser) and vite.config.js (at build time),
// so keep this file free of Vue and browser imports.
const siteUrl = 'https://dusty.codes'
const defaultDescription = 'Full Stack Software Engineer and open source developer'

export const pageMeta = {
  '/': {
    url: `${siteUrl}/`,
    title: 'Dusty Codes - Home',
    ogTitle: 'Dustin Hershman',
    description: defaultDescription
  },
  '/about': {
    url: `${siteUrl}/about`,
    title: 'Dusty Codes - About',
    description: 'Dustin Hershman is a full-stack engineer who builds kind, private, and accessible software, and loves teaching, retro games, and conventions.'
  },
  '/skills': {
    url: `${siteUrl}/skills`,
    title: 'Dusty Codes - Skills',
    description: 'What Dustin Hershman works with most, including JavaScript, TypeScript, Vue, Elm, Node.js, Ruby, Python, and PostgreSQL, and where those skills have been used.'
  },
  '/apps': {
    url: `${siteUrl}/apps`,
    title: 'Dusty Codes - Apps',
    description: 'Full applications built by Dustin Hershman, including Con-Goer and Rebloom.'
  },
  '/projects': {
    url: `${siteUrl}/projects`,
    title: 'Dusty Codes - Open Source',
    description: 'Open source JavaScript libraries and tools by Dustin Hershman, including Vue Debounce, Tap Junit, Phone Fns, and Kyanite.'
  },
  '/experience': {
    url: `${siteUrl}/experience`,
    title: 'Dusty Codes - Experience',
    description: 'Over 12 years of building software and teaching people to code, with the highlights and stories from each of Dustin Hershman\'s jobs along the way.'
  },
  // Becomes 404.html, which netlify.toml serves for any url without a page
  '/404': {
    title: 'Dusty Codes - Page Not Found',
    description: 'A kitten pushed some buttons and this page closed.'
  }
}

// Keys match the data-hid attributes on the meta tags in index.html
export function getMetaTags ({ title, ogTitle = title, description, url = `${siteUrl}/` }) {
  return {
    description,
    'og:url': url,
    'og:title': ogTitle,
    'og:description': description
  }
}
