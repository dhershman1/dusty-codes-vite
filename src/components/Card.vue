<template>
  <div
    :class="['card', 'media-item', { 'card--featured': $slots.demo }]"
  >
    <section class="card__main">
      <slot name="main" />
    </section>
    <section class="card__text">
      <slot name="text" />
    </section>
    <section class="card__links">
      <a
        :href="sourceLink"
        class="btn btn--sm btn__outline"
        :aria-label="`View source, ${name} (opens in a new tab)`"
        target="_blank"
      >
        <github-icon aria-hidden="true" />
        View source
      </a>
      <a
        v-if="docLink"
        :href="docLink"
        class="btn btn--sm btn__outline"
        :aria-label="`Docs, ${name} (opens in a new tab)`"
        target="_blank"
      >
        Docs
        <span aria-hidden="true">↗</span>
      </a>
    </section>
    <section
      v-if="$slots.demo"
      class="card__demo"
    >
      <slot name="demo" />
    </section>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useMotion } from '@vueuse/motion'
import { GithubIcon } from '@dev.icons/vue/mono'

const animation = (i) => ({
  initial: {
    y: 30,
    opacity: 0,
    scale: 0.6
  },
  visibleOnce: {
    y: 0,
    opacity: 1,
    scale: 1,
    transition: {
      type: 'spring',
      delay: 50 * i
    }
  }
})

onMounted(() => {
  const mediaItems = document.querySelectorAll('.media-item')

  mediaItems.forEach((mediaItem, i) => {
    useMotion(mediaItem, animation(i))
  })
})

defineProps({
  name: {
    type: String,
    required: true
  },
  sourceLink: {
    type: String,
    required: true
  },
  docLink: {
    type: String,
    default: ''
  }
})
</script>

<style scoped>
/* A card with a demo gets a full row, with the demo beside everything else */
.card.card--featured {
  display: grid;
  grid-column: 1 / -1;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  grid-template-rows: 1fr auto auto;
}

.card--featured > * {
  grid-column: 1;
}

.card--featured .card__demo {
  grid-column: 2;
  grid-row: 1 / -1;
}

.card__demo {
  padding: 1rem;
}

@media screen and (max-width: 768px) {
  .card.card--featured {
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: none;
  }

  .card--featured .card__demo {
    grid-column: 1;
    grid-row: auto;
  }
}

.card__links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  padding: 0 1rem 1rem;
}

.btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
}

.btn svg {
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

.btn:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}
</style>
