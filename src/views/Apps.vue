<template>
  <section class="apps">
    <h1 class="page-title txt-center amatic-sc-bold">
      Applications
    </h1>
    <app-showcase
      v-for="app in apps"
      :key="app.name"
      :app="app"
    />
  </section>
</template>

<script setup>
import AppShowcase from '../components/AppShowcase.vue'
import conGoerImage from '../assets/apps/con-goer.webp'
import rebloomImage from '../assets/apps/rebloom.webp'

// The first link is shown as the main button
// Link icons can be 'external', 'tangled', or 'github'
const apps = [
  {
    name: 'Con-Goer',
    status: 'Live',
    tagline: 'Track what you want to buy at a convention, and what you actually paid.',
    summary: 'I wanted an at-a-glance idea of what the items on my list would cost me before walking a convention floor, something to help me set expectations and give me a rough range of costs. It even doubles as a shopping list!',
    highlights: [
      'Mobile-first design, since you usually don\'t have your laptop on you at an event',
      'Everything stays on your device using localStorage, simple and private',
      'Compares your budget to what you\'ve spent and what\'s left to find'
    ],
    stack: ['Elm', 'CSS', 'localStorage'],
    links: [
      { text: 'Try it out', url: 'https://dhershman.tngl.io/con-goer/', icon: 'external' },
      { text: 'View source', url: 'https://tangled.org/dusty.codes/con-goer', icon: 'tangled' }
    ],
    image: {
      src: conGoerImage,
      alt: 'Con-Goer on a phone, showing a budget bar and a binder of handheld consoles with their prices',
      width: 780,
      height: 1600,
      phone: true
    }
  }, {
    name: 'Rebloom',
    status: 'In development',
    tagline: 'A cozy, private-by-default blogging site for people who make things.',
    summary: 'A social media project I wanted to take a stab at, built with the user in mind. Rebloom is friendly and human-first, with privacy and accessibility as the top goals.',
    highlights: [
      'One visibility engine decides who can see each post, so the privacy rules live in a single place',
      'Built to meet WCAG 2.2 AA, with accessibility tests running in CI',
      'Has its own brand and style guide, with light, dim, and dark themes',
      'Built to be fun without being overwhelming, so even the busiest pages stay calm'
    ],
    stack: ['Elm', 'Node.js', 'PostgreSQL'],
    links: [
      { text: 'See the style guide', url: 'https://rebloom.tngl.sh/', icon: 'external' },
      { text: 'View source', url: 'https://tangled.org/rebloom.tngl.sh/rebloom', icon: 'tangled' }
    ],
    image: {
      src: rebloomImage,
      alt: 'The Rebloom style guide, showing the cover banner on its components page',
      width: 1920,
      height: 1200
    }
  }
]
</script>

<style scoped>
.apps {
  width: 100%;
  max-width: 62.5rem;
  margin: 0 auto;
}
</style>
