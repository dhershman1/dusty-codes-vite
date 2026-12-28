// Shared by the router (in the browser) and vite.config.js (at build time),
// so keep this file free of Vue and browser imports.
const defaultDescription = 'Full Stack Software Engineer and open source developer'

export const pageMeta = {
  '/': {
    title: 'Dusty Codes - Home',
    ogTitle: 'Dustin Hershman',
    description: defaultDescription
  },
  '/about': {
    title: 'Dusty Codes - About',
    description: 'Dusty Codes is a personal portfolio website of a software engineer, Dustin Hershman. Dustin is a full-stack developer with experience in JavaScript, Node.js, React, Vue, and more.'
  },
  '/skills': {
    title: 'Dusty Codes - Skills',
    description: 'What Dustin Hershman works with most, including JavaScript, TypeScript, Vue, Elm, Node.js, and PostgreSQL, and where those skills have been used.'
  },
  '/apps': {
    title: 'Dusty Codes - Apps',
    description: 'Full applications built by Dustin Hershman, including Con-Goer and Rebloom.'
  },
  '/projects': {
    title: 'Dusty Codes - Open Source',
    description: defaultDescription
  },
  '/experience': {
    title: 'Dusty Codes - Experience',
    description: defaultDescription
  }
}

// Keys match the data-hid attributes on the meta tags in index.html
export function getMetaTags ({ title, ogTitle = title, description }) {
  return {
    description,
    'og:title': ogTitle,
    'og:description': description
  }
}
