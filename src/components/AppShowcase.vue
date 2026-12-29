<template>
  <article
    v-motion
    class="showcase"
    :initial="still ? undefined : { y: 30, opacity: 0 }"
    :visible-once="still ? undefined : { y: 0, opacity: 1 }"
  >
    <div class="showcase__image">
      <img
        :class="{ phone: app.image.phone }"
        :src="app.image.src"
        :alt="app.image.alt"
        :width="app.image.width"
        :height="app.image.height"
      >
    </div>
    <div class="showcase__details">
      <div class="showcase__title">
        <h2>{{ app.name }}</h2>
        <span class="showcase__status">{{ app.status }}</span>
      </div>
      <p class="showcase__tagline">
        {{ app.tagline }}
      </p>
      <p>{{ app.summary }}</p>
      <ul class="showcase__highlights">
        <li
          v-for="highlight in app.highlights"
          :key="highlight"
        >
          {{ highlight }}
        </li>
      </ul>
      <p class="showcase__stack">
        {{ app.stack.join(' · ') }}
      </p>
      <div class="showcase__links">
        <a
          v-for="(link, i) in app.links"
          :key="link.url"
          :href="link.url"
          :class="['btn', 'btn--md', i === 0 ? 'btn__primary' : 'btn__outline']"
          :aria-label="`${link.text}, ${app.name} (opens in a new tab)`"
          target="_blank"
        >
          <component
            :is="logos[link.icon]"
            v-if="logos[link.icon]"
            aria-hidden="true"
          />
          {{ link.text }}
          <span
            v-if="link.icon === 'external'"
            aria-hidden="true"
          >↗</span>
        </a>
      </div>
    </div>
  </article>
</template>

<script setup>
import { GithubIcon } from '@dev.icons/vue/mono'
import TangledIcon from '../assets/tangled.svg'
import { prefersReducedMotion } from '../reduced-motion'

const still = prefersReducedMotion()

const logos = {
  github: GithubIcon,
  tangled: TangledIcon
}

defineProps({
  app: {
    type: Object,
    required: true
  }
})
</script>

<style scoped>
.showcase {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  align-items: center;
  padding: 2rem 0;
}

/* Every other app swaps sides */
.showcase:nth-of-type(even) .showcase__image {
  order: 1;
}

.showcase__image {
  text-align: center;
}

.showcase__image img {
  max-width: 100%;
  height: auto;
  border-radius: 0.75rem;
  box-shadow: 0 4px 16px rgba(0, 0, 0, .3);
}

.showcase__image .phone {
  width: 16.25rem;
  border-radius: 1.5rem;
}

.showcase__details {
  min-width: 0;
  overflow-wrap: anywhere;
}

.showcase__title {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem;
}

.showcase__title h2 {
  font-size: 1.75rem;
  margin: 0;
}

.showcase__status {
  border: 1px solid currentColor;
  border-radius: 1rem;
  font-size: 0.75rem;
  padding: 0.1rem 0.6rem;
}

.showcase__details p,
.showcase__highlights {
  font-size: 1rem;
}

.showcase__details .showcase__tagline {
  font-size: 1.125rem;
  font-weight: 600;
}

.showcase__highlights {
  list-style-type: disc;
  padding-left: 1.25rem;
}

.showcase__links {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}

.showcase__links .btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
}

.showcase__links svg {
  width: 1.25rem;
  height: 1.25rem;
}

.btn__outline {
  border-color: currentColor;
  color: inherit;
}

.btn__outline:hover {
  color: var(--accent);
}

@media screen and (max-width: 768px) {
  .showcase {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }

  .showcase:nth-of-type(even) .showcase__image {
    order: 0;
  }
}
</style>
