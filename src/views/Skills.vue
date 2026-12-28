<template>
  <section class="skills">
    <h2 class="txt-center amatic-sc-bold">
      Skills
    </h2>
    <figure>
      <picture>
        <source
          srcset="/svgs/progressive-app-dark.svg"
          media="(prefers-color-scheme: dark)"
        >
        <img
          src="/svgs/progressive-app.svg"
          alt=""
        >
      </picture>
    </figure>

    <h3>What I work with most</h3>
    <ul class="main-skills">
      <li
        v-for="skill in mainSkills"
        :key="skill.name"
        class="card main-skill"
      >
        <span class="skill-icon">
          <component
            :is="skill.icon"
            aria-hidden="true"
          />
        </span>
        <div>
          <h4>{{ skill.name }}</h4>
          <p v-if="skill.note">
            {{ skill.note }}
          </p>
          <ul
            v-else
            class="projects"
          >
            <li
              v-for="project in skill.projects"
              :key="project.name"
            >
              <a
                :href="project.url"
                target="_blank"
              >{{ project.name }}</a>
            </li>
          </ul>
        </div>
      </li>
    </ul>

    <template
      v-for="group in otherSkills"
      :key="group.title"
    >
      <h3>{{ group.title }}</h3>
      <ul class="skill-list">
        <li
          v-for="skill in group.skills"
          :key="skill.name"
          class="card"
        >
          <span class="skill-icon">
            <component
              :is="skill.icon"
              aria-hidden="true"
            />
          </span>
          {{ skill.name }}
        </li>
      </ul>
    </template>
  </section>
</template>

<script setup>
import {
  Javascript as JavascriptIcon,
  Css3 as Css3Icon,
  NodejsIcon,
  _React as ReactIcon,
  _Vue as VuejsIcon,
  Python as PythonIcon,
  Elm as ElmIcon,
  TypescriptIcon,
  Postgresql as PostgresqlIcon,
  Mysql as MysqlIcon,
  Ruby as RubyIcon,
  Go as GoIcon,
  Aws as AwsIcon,
  HaskellIcon,
  Clojure as ClojureIcon
} from '@dev.icons/vue'
// @dev.icons/vue's Html5 icon renders flat black instead of the brand orange, so sourced from devicon directly
import Html5Icon from 'devicon/icons/html5/html5-original.svg'

// Each of these shows projects I have built with it, or a note on where I have used it
const mainSkills = [
  {
    name: 'JavaScript',
    icon: JavascriptIcon,
    projects: [
      { name: 'Kyanite', url: 'https://github.com/dhershman1/kyanite' },
      { name: 'Phone Fns', url: 'https://github.com/dhershman1/phone-fns' }
    ]
  }, {
    name: 'TypeScript',
    icon: TypescriptIcon,
    note: 'Used at Activated Insights and Axuall, mentored my team on it at Olive AI, and use it for the types in my open source libraries'
  }, {
    name: 'Vue',
    icon: VuejsIcon,
    projects: [
      { name: 'This site', url: 'https://github.com/dhershman1/dusty-codes-vite' },
      { name: 'Vue Debounce', url: 'https://github.com/dhershman1/vue-debounce' }
    ]
  }, {
    name: 'Elm',
    icon: ElmIcon,
    projects: [
      { name: 'Con-Goer', url: 'https://tangled.org/dusty.codes/con-goer' },
      { name: 'Rebloom', url: 'https://tangled.org/rebloom.tngl.sh/rebloom' }
    ]
  }, {
    name: 'Node.js',
    icon: NodejsIcon,
    projects: [
      { name: 'Rebloom\'s API', url: 'https://tangled.org/rebloom.tngl.sh/rebloom' },
      { name: 'Octoris', url: 'https://github.com/dhershman1/octoris' },
      { name: 'Tap Junit', url: 'https://github.com/dhershman1/tap-junit' }
    ]
  }, {
    name: 'Ruby',
    icon: RubyIcon,
    note: 'Rails APIs and background jobs at Activated Insights'
  }, {
    name: 'Python',
    icon: PythonIcon,
    note: 'Job queues and credential checks at Axuall'
  }, {
    name: 'PostgreSQL',
    icon: PostgresqlIcon,
    projects: [
      { name: 'Rebloom', url: 'https://tangled.org/rebloom.tngl.sh/rebloom' }
    ]
  }
]

const otherSkills = [
  {
    title: 'Also comfortable with',
    skills: [
      { name: 'React', icon: ReactIcon },
      { name: 'MySQL', icon: MysqlIcon },
      { name: 'HTML', icon: Html5Icon },
      { name: 'CSS', icon: Css3Icon }
    ]
  }, {
    title: 'Have explored',
    skills: [
      { name: 'Haskell', icon: HaskellIcon },
      { name: 'Clojure', icon: ClojureIcon },
      { name: 'Go', icon: GoIcon },
      { name: 'AWS', icon: AwsIcon }
    ]
  }
]
</script>

<style scoped>
.skills {
  width: 100%;
  max-width: 62.5rem;
  margin: 0 auto;
}

figure {
  margin: 1rem 0;
  text-align: center;
}

figure img {
  height: 14rem;
  max-width: 100%;
}

h3 {
  font-size: 1.5rem;
  margin: 2rem 0 1rem;
}

h4 {
  font-size: 1.25rem;
  margin: 0;
}

ul {
  margin: 0;
  padding: 0;
}

.main-skill p {
  margin: 0.25rem 0 0;
}

/* The icons are made for light backgrounds, so they keep one in dark mode */
.skill-icon {
  display: flex;
  background-color: var(--white);
  border-radius: 0.5rem;
  padding: 0.25rem;
}

.skill-icon svg {
  width: 1.75rem;
  height: 1.75rem;
}

.main-skills {
  display: grid;
  gap: 1rem;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 22rem), 1fr));
}

.main-skill {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
}

.main-skill .skill-icon svg {
  width: 4rem;
  height: 4rem;
}

.projects {
  display: flex;
  flex-wrap: wrap;
  column-gap: 1rem;
}

.projects a {
  display: inline-block;
  padding: 0.25rem 0;
  text-decoration: underline;
}

.skill-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.skill-list li {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem 0.5rem 0.5rem;
}

/* Very narrow, or very large text */
@media screen and (max-width: 17em) {
  .main-skill {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
