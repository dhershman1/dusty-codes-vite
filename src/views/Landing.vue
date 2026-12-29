<template>
  <section class="landing txt-center">
    <div class="landing__title">
      <div class="brand">
        <brand />
      </div>
      <h1 class="amatic-sc-bold">
        Hi, I'm Dustin Hershman
      </h1>
      <p class="tagline">
        <span class="sr-only">{{ tagline }}</span>
        <!-- The untyped part is there but hidden, so the text doesn't move around as it types -->
        <span aria-hidden="true"><span class="tagline__typed">{{ tagline.slice(0, typed) }}</span><span class="tagline__rest">{{ tagline.slice(typed) }}</span></span>
      </p>
      <div class="landing__cta">
        <router-link
          to="/apps"
          class="btn btn__primary btn--lg"
        >
          See my apps
        </router-link>
        <router-link
          to="/projects"
          class="btn btn__outline btn--lg"
        >
          Open source
        </router-link>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { RouterLink } from 'vue-router'
import brand from '../assets/brand.svg'
import { prefersReducedMotion } from '../reduced-motion'

const tagline = 'I build kind, private, and accessible software'
const typed = ref(0)
let timer

onMounted(() => {
  if (prefersReducedMotion()) {
    typed.value = tagline.length
    return
  }

  timer = setInterval(() => {
    typed.value++

    if (typed.value === tagline.length) clearInterval(timer)
  }, 75)
})

onUnmounted(() => clearInterval(timer))
</script>

<style scoped>

figure img {
  height: auto;
  max-width: 100%;
}

.landing {
  display: grid;
}

.landing__title {
  align-self: center;
}

.landing__cta {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  justify-content: center;
  margin-top: 2rem;
  margin-bottom: 2rem;
}

.btn__outline {
  border-color: currentColor;
  color: inherit;
}

.btn__outline:hover {
  color: var(--accent);
}

.tagline {
  font-size: 1.125rem;
  margin: 0;
}

.tagline__rest {
  visibility: hidden;
}

/* Positioned so the cursor never takes up space or splits a word. It goes away after 5 blinks,
   since anything that blinks for longer needs a way to stop it */
.tagline__typed::after {
  animation: 1s blink step-end 5 forwards;
  content: '|';
  position: absolute;
}

@keyframes blink {
  50%,
  to {
    opacity: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .tagline__typed::after {
    content: none;
  }
}

@media screen and (max-width: 768px) {
  figure {
    margin: 0;
  }

  .landing {
    grid-template-rows: 1fr min-content;
    grid-template-columns: none;
    gap: 0;
  }

  .landing__title {
    align-self: flex-start;
  }

  .landing__image img {
    height: 18.75rem;
    width: 18.75rem;
  }
}
</style>
