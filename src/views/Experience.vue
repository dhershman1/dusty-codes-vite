<template>
  <section class="experience">
    <h2 class="txt-center amatic-sc-bold">
      Experience
    </h2>
    <div class="view-toggle">
      <button
        type="button"
        class="btn btn--md btn__outline"
        @click="toggleView"
      >
        {{ showAll ? 'Show timeline' : 'Show everything' }}
      </button>
    </div>

    <ol
      v-if="showAll"
      class="timeline"
    >
      <li
        v-for="job in jobs"
        :key="job.name"
        class="timeline-item"
      >
        <div class="timeline-marker" />
        <job-details :job="job" />
      </li>
    </ol>

    <div
      v-else
      class="explorer"
    >
      <div
        ref="rail"
        class="rail"
      >
        <div
          class="rail__track"
          role="tablist"
          aria-label="Jobs, newest first"
          aria-orientation="vertical"
          :style="{ '--count': jobs.length, '--progress': selected / (jobs.length - 1) }"
          @keydown="onKeydown"
        >
          <button
            v-for="(job, i) in jobs"
            :id="`job-tab-${i}`"
            :key="job.name"
            ref="tabs"
            type="button"
            role="tab"
            :class="['rail__job', { 'rail__job--passed': i <= selected }]"
            :aria-label="`${job.shortName}, ${job.year}`"
            :aria-selected="i === selected"
            :aria-controls="`job-panel-${i}`"
            :tabindex="i === selected ? 0 : -1"
            @click="select(i)"
          >
            <span class="rail__dot" />
            <span class="rail__year">{{ job.year }}</span>
            <span class="rail__name">{{ job.shortName }}</span>
          </button>
        </div>
      </div>

      <div class="details">
        <div class="panels">
          <div
            v-for="(job, i) in jobs"
            :id="`job-panel-${i}`"
            :key="job.name"
            role="tabpanel"
            :aria-labelledby="`job-tab-${i}`"
            :tabindex="i === selected ? 0 : -1"
            :class="['panel', panelState(i)]"
          >
            <job-details :job="job" />
          </div>
        </div>
        <div class="steps">
          <button
            type="button"
            class="btn btn--md btn__outline"
            :aria-disabled="selected === 0"
            @click="select(selected - 1)"
          >
            <span aria-hidden="true">‹</span> Newer
          </button>
          <p role="status">
            {{ selected + 1 }} of {{ jobs.length }}<span class="sr-only">, {{ jobs[selected].shortName }}</span>
          </p>
          <button
            type="button"
            class="btn btn--md btn__outline"
            :aria-disabled="selected === jobs.length - 1"
            @click="select(selected + 1)"
          >
            Older <span aria-hidden="true">›</span>
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import JobDetails from '../components/JobDetails.vue'

// story is a short, human line about the job. Empty ones show a reminder in dev, and nothing on the live site
const jobs = [
  {
    date: 'November 2024 - September 2026',
    name: 'Activated Insights (Formerly CareAcademy)',
    shortName: 'Activated Insights',
    year: '2024',
    position: 'Senior Software Engineer',
    highlights: [
      'Built the Rails backend for our open APIs, used by internal teams and outside integrators',
      'Owned background jobs that ran tens of thousands of times a day, including how they retried and recovered from failures',
      'Built monitoring that let our team and others see the health of our APIs and job queues',
      'Helped move the frontend from Vue 2 to Vue 3, and held every feature to our accessibility standards'
    ],
    stack: ['ruby', 'vue', 'typescript', 'postgres'],
    story: 'The team I worked with here was awesome. They took a risk on me despite my lack of Ruby knowledge, and helped me understand syntax differences, Rails sugar, and more. We built great things together, like converting the app to Vue 3 and making it more accessible. We even made our learning management system (LMS) handling more flexible by accident, because we thought we were just adding one new business LMS into the fray.'
  }, {
    date: 'September 2021 - November 2024',
    name: 'Axuall, Inc',
    shortName: 'Axuall',
    year: '2021',
    position: 'Senior Full Stack Software Engineer',
    highlights: [
      'Designed APIs that verify the credentials of healthcare professionals, keeping sensitive data safe under HIPAA',
      'Built Python job queues that gathered and verified credentials automatically',
      'Aided in moving our credentialing services into an API off a blockchain system, without breaking the teams that used it',
      'Helped lay the groundwork for moving from Vue 2 to Vue 3 one component at a time'
    ],
    stack: ['python', 'vue', 'typescript', 'postgres'],
    story: 'My experience with Axuall was a great one. The day after I started, my onboarding buddy went on vacation, leaving me in the middle of a giant Python codebase with a "here are some documents, you\'ll figure it out." And figure it out I did, releasing my first feature that same week! (That onboarding buddy is still one of my best friends to this day.)'
  }, {
    date: 'August 2020 - May 2021',
    name: 'Olive AI',
    shortName: 'Olive AI',
    year: '2020',
    position: 'Software Automation Engineer',
    highlights: [
      'Built automation that gathered provider data for prior authorizations',
      'Mentored the team on writing automation in TypeScript instead of a drag-and-drop tool, which sped up development'
    ],
    stack: ['typescript'],
    story: 'Bringing my whole team into a world of building functionality directly in TypeScript, instead of the drag-and-drop builder they were used to, was a huge triumph for me. The excitement from the team stays with me to this day.'
  }, {
    date: 'June 2018 - June 2020',
    name: 'Dumpsters.com (Formerly Budget Dumpster)',
    shortName: 'Dumpsters.com',
    year: '2018',
    position: 'Full Stack Software Engineer',
    highlights: [
      'Led JavaScript and Vue development for our in-house sales and admin apps, mentoring the team along the way',
      'Built our CI/CD tooling, a full testing suite, and a login API shared across our apps'
    ],
    stack: ['javascript', 'vue', 'postgres'],
    story: 'I remember showing up for my first day and getting set up when my manager came to my desk to welcome me. He told me the other developers had come to him immediately and said, "We have to hire this guy no matter what." I think that was the first time I realized how much I had grown as an engineer.'
  }, {
    date: 'July 2017 - June 2020',
    name: 'Case Western Reserve University',
    shortName: 'Case Western',
    year: '2017',
    position: 'Instructor, part-time',
    highlights: [
      'Taught HTML, CSS, JavaScript, and React, and guided students through the MERN stack'
    ],
    stack: ['html', 'css', 'javascript', 'react'],
    story: 'If you\'d told me growing up that I\'d be teaching at a university, I\'d have laughed it off. This was an amazing experience, and it truly helped me grow and figure out good ways to approach mentoring. I\'ll never forget the laughter in the room as I cracked plenty of jokes to help ease students\' worries and doubts. A room filled with laughter can warm any heart, after all.'
  }, {
    date: 'May 2014 - June 2018',
    name: 'Dealer Tire',
    shortName: 'Dealer Tire',
    year: '2014',
    position: 'Software Developer',
    highlights: [
      'Built a recommendations engine that replaced picking products by hand across hundreds of dealership websites',
      'Built a pricing engine that brought promotions, discounts, rebates, and coupons into one place',
      'Helped move projects over to Node.js'
    ],
    stack: ['node', 'javascript'],
    story: 'Two of the best projects I ever worked on were at Dealer Tire: a recommendations engine and a pricing engine, which I called Recigne and Priceavizer. They were some of the first really big features of my career, and I had so much fun building them that I finished a few months early because I couldn\'t put the code down. Spoiler: they\'re still being used even today!'
  }
]

const VIEW_KEY = 'experience-view'

// Storage can be blocked by the browser, the page should still work without it
function readView () {
  try {
    return localStorage.getItem(VIEW_KEY)
  } catch {
    return null
  }
}

function saveView (view) {
  try {
    localStorage.setItem(VIEW_KEY, view)
  } catch {
    // Not remembering the choice is fine
  }
}

const showAll = ref(readView() === 'all')
const selected = ref(0)
const rail = ref(null)
const tabs = ref([])

function toggleView () {
  showAll.value = !showAll.value
  saveView(showAll.value ? 'all' : 'timeline')
}

function select (i) {
  if (i < 0 || i >= jobs.length) return

  selected.value = i

  // On phones the timeline can be wider than the screen, so keep the current job in view
  const tab = tabs.value[i]
  rail.value.scrollLeft = tab.offsetLeft - (rail.value.clientWidth - tab.offsetWidth) / 2
}

function onKeydown (event) {
  const last = jobs.length - 1
  const moves = {
    ArrowDown: Math.min(selected.value + 1, last),
    ArrowRight: Math.min(selected.value + 1, last),
    ArrowUp: Math.max(selected.value - 1, 0),
    ArrowLeft: Math.max(selected.value - 1, 0),
    Home: 0,
    End: last
  }

  if (!(event.key in moves)) return

  event.preventDefault()
  select(moves[event.key])
  tabs.value[selected.value].focus()
}

function panelState (i) {
  if (i === selected.value) return 'panel--current'

  return i < selected.value ? 'panel--newer' : 'panel--older'
}
</script>

<style scoped>
.view-toggle {
  display: flex;
  justify-content: center;
  margin: 1rem 0 2rem;
}

.btn__outline {
  background: none;
  border-color: currentColor;
  color: inherit;
  font-family: inherit;
  white-space: nowrap;
}

.btn__outline:not([aria-disabled="true"]):hover {
  color: var(--accent);
}

.btn__outline[aria-disabled="true"] {
  cursor: default;
  opacity: 0.5;
}

.btn:focus-visible,
.rail__job:focus-visible,
.panel:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.explorer {
  display: grid;
  grid-template-columns: 14rem minmax(0, 1fr);
  gap: 2rem;
  max-width: 62.5rem;
  margin: 0 auto;
}

.rail__track {
  position: relative;
  display: grid;
  grid-auto-rows: 4rem;
}

/* The line runs between the middle of the first and last dots */
.rail__track::before,
.rail__track::after {
  content: '';
  position: absolute;
  top: calc(50% / var(--count));
  bottom: calc(50% / var(--count));
  left: calc(1rem - 1px);
  width: 2px;
  background-color: var(--timeline);
}

.rail__track::after {
  background-color: var(--accent);
  transform: scaleY(var(--progress));
  transform-origin: top;
  transition: transform 0.35s ease-out;
}

.rail__job {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: 2rem 1fr;
  align-content: center;
  align-items: center;
  column-gap: 0.5rem;
  padding: 0;
  border: none;
  background: none;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
}

.rail__dot {
  grid-row: span 2;
  justify-self: center;
  width: 1rem;
  height: 1rem;
  box-sizing: border-box;
  border: 2px solid var(--timeline);
  border-radius: 50%;
  background-color: var(--jet);
  transition: all 0.25s ease-out;
}

.rail__job--passed .rail__dot {
  border-color: var(--accent);
}

.rail__job[aria-selected="true"] .rail__dot {
  background-color: var(--accent);
  transform: scale(1.4);
}

.rail__year {
  font-size: 0.875rem;
}

.rail__job[aria-selected="true"] .rail__name,
.rail__job:hover .rail__name {
  font-weight: 700;
}

/* Every job shares one spot, so the page keeps its height as you click through */
.panels {
  display: grid;
}

.panel {
  grid-area: 1 / 1;
  visibility: hidden;
  opacity: 0;
  transition: all 0.12s ease-in;
}

.panel--newer {
  transform: translateY(-1rem);
}

.panel--older {
  transform: translateY(1rem);
}

.panel--current {
  visibility: visible;
  opacity: 1;
  transform: none;
  transition: all 0.25s ease-out 0.1s;
}

.panel :deep(.timeline-content) {
  padding: 0.5rem 0;
}

.panel :deep(.highlights li) {
  opacity: 0;
  transform: translateX(0.75rem);
}

.panel--current :deep(.highlights li) {
  opacity: 1;
  transform: none;
  transition: all 0.2s ease-out calc(0.12s + var(--i) * 0.05s);
}

.steps {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  margin-top: 1rem;
}

.steps p {
  margin: 0;
}

@media (prefers-color-scheme: light) {
  .rail__dot {
    background-color: var(--lightgrey);
    border-color: var(--dark);
  }

  .rail__track::before {
    background-color: var(--dark);
  }
}

@media screen and (max-width: 48em) {
  .explorer {
    grid-template-columns: minmax(0, 1fr);
    gap: 1rem;
  }

  .rail {
    position: relative;
    overflow-x: auto;
  }

  /* Shorter jobs leave a gap under their details, so keep the buttons above it */
  .details {
    display: flex;
    flex-direction: column;
  }

  .steps {
    order: -1;
    margin: 0 0 1rem;
  }

  .rail__track {
    grid-auto-flow: column;
    grid-auto-columns: minmax(3rem, 1fr);
    grid-auto-rows: auto;
    min-width: min-content;
  }

  .rail__track::before,
  .rail__track::after {
    top: calc(1.25rem - 1px);
    bottom: auto;
    left: calc(50% / var(--count));
    right: calc(50% / var(--count));
    width: auto;
    height: 2px;
  }

  .rail__track::after {
    transform: scaleX(var(--progress));
    transform-origin: left;
  }

  .rail__job {
    grid-template-columns: 1fr;
    justify-items: center;
    row-gap: 0.5rem;
    padding: 0.75rem 0;
  }

  .rail__dot {
    grid-row: auto;
  }

  .rail__job[aria-selected="true"] .rail__year {
    font-weight: 700;
  }

  /* The name is right below in the details, so it is only kept for screen readers */
  .rail__name {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }
}

@media (prefers-reduced-motion: reduce) {
  .rail__track::after,
  .rail__dot,
  .panel,
  .panel :deep(.highlights li) {
    transition: none;
  }
}
</style>
