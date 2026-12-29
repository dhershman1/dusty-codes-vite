<template>
  <section class="portfolio">
    <h1 class="page-title txt-center amatic-sc-bold">
      Open Source
    </h1>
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
            <h2>{{ lib.name }}</h2>
            <p class="summary">
              {{ lib.summary }}
            </p>
          </div>
        </template>
        <template #text>
          <repo-stats
            :name="lib.name"
            :repo="lib.repo"
          />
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
import { onMounted } from 'vue'
import Card from '../components/Card.vue'
import DebounceDemo from '../components/DebounceDemo.vue'
import RepoStats from '../components/RepoStats.vue'
import { loadRepoStats } from '../repo-stats'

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

onMounted(() => loadRepoStats(projects.map(({ repo }) => repo)))
</script>

<style scoped>
.project-name h2 {
  font-size: 1.5rem;
  margin: 0;
}
.summary {
  max-width: 18.75rem;
}
</style>
