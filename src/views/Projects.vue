<template>
  <section class="portfolio">
    <h2 class="txt-center amatic-sc-bold">
      Open Source
    </h2>
    <div class="card-container">
      <card
        v-for="lib in projects"
        :key="lib.repo"
        :name="lib.name"
        :source-link="`https://github.com/dhershman1/${lib.repo}`"
        :doc-link="lib.doc"
      >
        <template #main>
          <div class="project-name">
            <h3>{{ lib.name }}</h3>
            <p class="summary">
              {{ lib.summary }}
            </p>
          </div>
        </template>
        <template #text>
          <a
            v-for="badge in getBadges(lib)"
            :key="badge.link"
            :href="badge.link"
            target="_blank"
            class="badge"
          >
            <img
              :src="badge.src"
              :alt="badge.alt"
              height="20"
            >
          </a>
        </template>
        <template
          v-if="lib.demo"
          #demo
        >
          <component :is="lib.demo" />
        </template>
      </card>
    </div>
  </section>
</template>

<script setup>
import Card from '../components/Card.vue'
import DebounceDemo from '../components/DebounceDemo.vue'

// Most downloaded first. repo is the name on both GitHub and npm
const projects = [
  {
    name: 'Vue Debounce',
    repo: 'vue-debounce',
    summary: 'A Vue directive that waits until someone stops typing before running your code.',
    demo: DebounceDemo
  }, {
    name: 'Tap Junit',
    repo: 'tap-junit',
    summary: 'Turns TAP test results into JUnit reports that CI tools like Jenkins, GitLab, and GitHub Actions can read.'
  }, {
    name: 'Phone Fns',
    repo: 'phone-fns',
    summary: 'A small, functional library for working with phone numbers in JavaScript.',
    doc: 'https://phone-fns.dusty.codes'
  }, {
    name: 'Kyanite',
    repo: 'kyanite',
    summary: 'A lightweight functional JavaScript library that only depends on itself.',
    doc: 'https://kyanite.dusty.codes'
  }, {
    name: 'Pinet',
    repo: 'pinet',
    summary: 'A documentation template that turns JSDoc comments into a website.'
  }, {
    name: 'Randoscando',
    repo: 'randoscando',
    summary: 'Random results you can repeat, by starting from the same seed.',
    doc: 'https://randoscando.dusty.codes'
  }
]

function getBadges ({ name, repo }) {
  return [{
    alt: `${name} stars on GitHub`,
    src: `https://img.shields.io/github/stars/dhershman1/${repo}?style=flat-square`,
    link: `https://github.com/dhershman1/${repo}`
  }, {
    alt: `${name} monthly downloads on npm`,
    src: `https://img.shields.io/npm/dm/${repo}.svg?style=flat-square`,
    link: `https://www.npmjs.com/package/${repo}`
  }]
}
</script>

<style scoped>
.badge {
  padding-right: 0.5rem;
}
.badge:last-child {
  padding-right: 0;
}
.project-name h3 {
  font-size: 1.5rem;
  margin: 0;
}
.summary {
  max-width: 18.75rem;
}
</style>
