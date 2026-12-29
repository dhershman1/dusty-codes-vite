<template>
  <ul class="stats">
    <li
      v-for="stat in stats"
      :key="stat.label"
    >
      <a
        :href="stat.link"
        class="badge"
        target="_blank"
      ><span class="badge__label">{{ stat.label }}</span> <span :class="['badge__value', `badge__value--${stat.label}`]">{{ stat.value }}</span><span class="sr-only">, {{ name }} (opens in a new tab)</span></a>
    </li>
  </ul>
</template>

<script setup>
import { computed } from 'vue'
import { repoStats } from '../repo-stats'

const props = defineProps({
  name: {
    type: String,
    required: true
  },
  repo: {
    type: String,
    required: true
  }
})

// 168511 becomes 169K
const { format } = new Intl.NumberFormat('en', { notation: 'compact' })

// Styled like the usual badge images but made of real text, so the numbers can be read out loud and resized
const stats = computed(() => {
  const stars = repoStats.stars[props.repo]
  const downloads = repoStats.downloads[props.repo]

  return [{
    label: 'stars',
    value: stars === undefined ? 'on GitHub' : format(stars),
    link: `https://github.com/dhershman1/${props.repo}`
  }, {
    label: 'downloads',
    value: downloads === undefined ? 'on npm' : `${format(downloads)}/month`,
    link: `https://www.npmjs.com/package/${props.repo}`
  }]
})
</script>

<style scoped>
.stats {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin: 0;
  padding: 0;
}

.stats li {
  min-width: 0;
}

/* The see-through border shows up in high contrast modes, where backgrounds are removed */
.badge {
  border: 1px solid transparent;
  border-radius: 0.25rem;
  color: var(--white);
  display: flex;
  flex-wrap: wrap;
  font-size: 0.8125rem;
  overflow: hidden;
}

.badge:hover {
  color: var(--white);
  text-decoration: underline;
}

.badge__label,
.badge__value {
  flex-grow: 1;
  min-width: 0;
  overflow-wrap: anywhere;
  padding: 0.125rem 0.5rem;
}

.badge__label {
  background-color: hsl(0, 0%, 33%);
}

.badge__value {
  font-weight: 600;
}

/* The usual badge blue and green, darkened so white text is easy to read on them */
.badge__value--stars {
  background-color: hsl(202, 100%, 34%);
}

.badge__value--downloads {
  background-color: hsl(103, 85%, 25%);
}
</style>
