<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import Socials from './components/Socials.vue'
import brand from './assets/brand.svg'

const route = useRoute()
const showMobile = ref(false)
const menuButton = ref(null)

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

// Covers the logo and the back button, not only the menu links
watch(() => route.path, closeMenu)
</script>

<template>
  <div class="grid">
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
    <main>
      <router-view />
    </main>
    <footer>
      <p>
        Made With ❤️ by <a
          class="link"
          href="https://github.com/dhershman1"
          target="_blank"
        >Dustin Hershman</a>
      </p>
      <socials />
    </footer>
  </div>
</template>

<style scoped>
.blinking-cursor {
  color: var(--lightgrey);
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
