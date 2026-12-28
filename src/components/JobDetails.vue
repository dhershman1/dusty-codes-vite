<template>
  <div class="timeline-content">
    <p class="heading">
      {{ job.date }}
    </p>
    <h3>{{ job.name }}</h3>
    <p class="position">
      {{ job.position }}
    </p>
    <p
      v-if="story"
      class="story"
    >
      {{ story }}
    </p>
    <ul class="highlights">
      <li
        v-for="(highlight, i) in job.highlights"
        :key="highlight"
        :style="{ '--i': i }"
      >
        {{ highlight }}
      </li>
    </ul>
    <div class="stack">
      <span
        v-for="tech in job.stack"
        :key="tech"
        class="stack__item"
      >
        <span class="stack__icon">
          <component
            :is="techs[tech].icon"
            aria-hidden="true"
          />
        </span>
        {{ techs[tech].name }}
      </span>
    </div>
  </div>
</template>

<script setup>
import {
  Javascript as JavascriptIcon,
  Css3 as Css3Icon,
  NodejsIcon,
  _React as ReactIcon,
  _Vue as VuejsIcon,
  Postgresql as PostgresqlIcon,
  Python as PythonIcon,
  TypescriptIcon,
  Ruby as RubyIcon
} from '@dev.icons/vue'
import Html5Icon from 'devicon/icons/html5/html5-original.svg'

const props = defineProps({
  job: {
    type: Object,
    required: true
  }
})

const techs = {
  css: { name: 'CSS', icon: Css3Icon },
  html: { name: 'HTML', icon: Html5Icon },
  javascript: { name: 'JavaScript', icon: JavascriptIcon },
  node: { name: 'Node.js', icon: NodejsIcon },
  postgres: { name: 'PostgreSQL', icon: PostgresqlIcon },
  python: { name: 'Python', icon: PythonIcon },
  react: { name: 'React', icon: ReactIcon },
  ruby: { name: 'Ruby', icon: RubyIcon },
  typescript: { name: 'TypeScript', icon: TypescriptIcon },
  vue: { name: 'Vue', icon: VuejsIcon }
}

// The reminder never reaches the live site
const placeholder = import.meta.env.DEV ? 'Your story goes here: a favorite moment, a lesson, or something that went hilariously wrong' : ''
const story = props.job.story || placeholder
</script>

<style scoped>
.story {
  border-left: 3px solid var(--accent);
  font-size: 1rem;
  font-style: italic;
  margin: 0.75rem 0;
  padding-left: 0.75rem;
}

.stack {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1rem;
  margin-top: 1rem;
}

.stack__item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

/* The icons are made for light backgrounds, so they keep one in dark mode */
.stack__icon {
  display: flex;
  background-color: var(--white);
  border-radius: 0.375rem;
  padding: 0.25rem;
}

.stack__icon svg {
  width: 1.25rem;
  height: 1.25rem;
}

/* Copies of an icon share the first copy's clipping shape. If that copy is in a hidden job
   the shape is hidden too, and every other copy goes blank */
.stack__icon :deep(clipPath *) {
  visibility: visible;
}
</style>
