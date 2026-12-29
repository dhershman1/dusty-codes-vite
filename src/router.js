import { createRouter, createWebHistory } from 'vue-router'

import About from './views/About.vue'
import Apps from './views/Apps.vue'
import Skills from './views/Skills.vue'
import Projects from './views/Projects.vue'
import Experience from './views/Experience.vue'
import Landing from './views/Landing.vue'
import NotFound from './views/NotFound.vue'
import { getMetaTags, pageMeta } from './page-meta'

const routes = [{
  path: '/',
  name: 'home',
  component: Landing,
  meta: pageMeta['/']
}, {
  path: '/about',
  name: 'about',
  component: About,
  meta: pageMeta['/about']
}, {
  path: '/skills',
  name: 'skills',
  component: Skills,
  meta: pageMeta['/skills']
}, {
  path: '/apps',
  name: 'apps',
  component: Apps,
  meta: pageMeta['/apps']
}, {
  path: '/projects',
  name: 'Projects',
  component: Projects,
  meta: pageMeta['/projects']
}, {
  path: '/experience',
  name: 'experience',
  component: Experience,
  meta: pageMeta['/experience']
}, {
  path: '/:path(.*)*',
  name: 'not-found',
  component: NotFound,
  meta: pageMeta['/404']
}]

const router = createRouter({
  history: createWebHistory(),
  routes,
  // The back button returns to where you were, every other page starts at the top
  scrollBehavior: (to, from, savedPosition) => savedPosition || { top: 0 }
})

router.afterEach(({ meta }) => {
  document.title = meta.title

  Object.entries(getMetaTags(meta)).forEach(([key, content]) => {
    document.querySelector(`meta[data-hid="${key}"]`)?.setAttribute('content', content)
  })
})

export default router
