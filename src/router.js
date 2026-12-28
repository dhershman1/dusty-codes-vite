import { createRouter, createWebHistory } from 'vue-router'

import About from './views/About.vue'
import Apps from './views/Apps.vue'
import Skills from './views/Skills.vue'
import Projects from './views/Projects.vue'
import Experience from './views/Experience.vue'
import Landing from './views/Landing.vue'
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
}]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.afterEach(({ meta }) => {
  // Unknown urls match no route, so there is nothing to update
  if (!meta.title) return

  document.title = meta.title

  Object.entries(getMetaTags(meta)).forEach(([key, content]) => {
    document.querySelector(`meta[data-hid="${key}"]`)?.setAttribute('content', content)
  })
})

export default router
