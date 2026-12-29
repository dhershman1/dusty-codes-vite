<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import HeartBurst from './components/HeartBurst.vue'
import Socials from './components/Socials.vue'
import brand from './assets/brand.svg'

const route = useRoute()
const showMobile = ref(false)
const menuButton = ref(null)
const main = ref(null)
const heartBurst = ref(null)

function toggleMenu () {
  showMobile.value = !showMobile.value
}

function closeMenu () {
  showMobile.value = false
}

function escapeMenu () {
  if (!showMobile.value) return

  closeMenu()
  menuButton.value.focus()
}

function skipToContent () {
  main.value.focus()
}

// Covers the logo and the back button, not only the menu links
watch(() => route.name, (name, previousName) => {
  closeMenu()

  // The browser already handles focus when the site first loads
  if (!previousName) return

  // Tells screen readers about the new page, and starts keyboard users at the top of it
  const heading = main.value.querySelector('h1')

  heading.tabIndex = -1
  heading.focus({ preventScroll: true })
}, { flush: 'post' })
</script>

<template>
  <div class="grid">
    <a
      class="skip-link"
      href="#main"
      @click.prevent="skipToContent"
    >
      Skip to content
    </a>
    <header @keydown.esc="escapeMenu">
      <div class="nav-content">
        <div class="logo">
          <router-link
            class="brand__wrapper"
            to="/"
          >
            <span class="brand">
              <brand />
            </span>
            Dusty Codes
          </router-link>
        </div>
        <button
          ref="menuButton"
          class="menu-icon"
          type="button"
          aria-label="Menu"
          aria-controls="main-menu"
          :aria-expanded="showMobile"
          @click="toggleMenu"
        >
          <span aria-hidden="true">{{ showMobile ? '✕' : '☰' }}</span>
        </button>
        <nav
          id="main-menu"
          :class="showMobile ? 'open-menu' : 'closed-menu'"
          @click="closeMenu"
        >
          <ul class="nav-items">
            <li>
              <router-link to="/about">
                About
              </router-link>
            </li>
            <li>
              <router-link to="/experience">
                Experience
              </router-link>
            </li>
            <li>
              <router-link to="/skills">
                Skills
              </router-link>
            </li>
            <li>
              <router-link to="/apps">
                Apps
              </router-link>
            </li>
            <li>
              <router-link to="/projects">
                Open Source
              </router-link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
    <main
      id="main"
      ref="main"
      tabindex="-1"
    >
      <router-view />
    </main>
    <footer>
      <p>
        Made with <button
          type="button"
          class="heart"
          @click="heartBurst.burst('+1 love')"
        >
          <span aria-hidden="true">&lt;3</span><span class="sr-only">love (send hearts)</span>
        </button> by <a
          class="link"
          href="https://github.com/dhershman1"
          target="_blank"
        >Dustin Hershman<span class="sr-only"> (opens in a new tab)</span></a>
      </p>
      <socials />
    </footer>
    <heart-burst ref="heartBurst" />
  </div>
</template>

<style scoped>
.blinking-cursor {
  color: var(--lightgrey);
}

.skip-link {
  background-color: var(--jet);
  border-radius: 0.375rem;
  color: var(--white);
  left: 1rem;
  padding: 0.75rem 1rem;
  position: absolute;
  top: 1rem;
  transition: none;
  z-index: 10;
}

.skip-link:not(:focus) {
  clip-path: inset(50%);
  height: 1px;
  overflow: hidden;
  padding: 0;
  white-space: nowrap;
  width: 1px;
}

/* Color alone isn't enough to tell a link apart from the text around it */
.link {
  text-decoration: underline;
}

/* The padding makes it easier to tap, and the margin keeps that from spacing out the sentence */
.heart {
  background: none;
  border: none;
  color: var(--accent);
  cursor: pointer;
  font: inherit;
  font-weight: 700;
  margin: -0.25rem -0.375rem;
  padding: 0.25rem 0.375rem;
}

@media (prefers-reduced-motion: no-preference) {
  .heart:hover,
  .heart:focus-visible {
    animation: heartbeat 1s ease-in-out infinite;
  }
}

@keyframes heartbeat {
  0%,
  30%,
  60%,
  100% {
    transform: scale(1);
  }

  15%,
  45% {
    transform: scale(1.35);
  }
}

main {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
}

.menu-icon {
  background: none;
  border: none;
  cursor: pointer;
  font-size: 1.5rem;
  line-height: 1;
  color: var(--jet);
  display: none;
}

.logo {
  display: inline-block;
  color: var(--accent);
  font-size: 1.875rem;
}

@media screen and (max-width: 768px) {
  .menu-icon {
    display: flex;
    width: 2.75rem;
    height: 2.75rem;
    padding: 0;
    align-items: center;
    justify-content: center;
  }

  /* Lets the name wrap instead of pushing the button to its own row */
  .logo {
    flex: 1;
    min-width: 0;
  }
}

@media (prefers-color-scheme: light) {
  .blinking-cursor {
    color: var(--dark);
  }

  .menu-icon {
    color: var(--white);
  }
}
</style>
