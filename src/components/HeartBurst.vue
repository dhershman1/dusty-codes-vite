<template>
  <div>
    <p
      :class="['message', { 'message--shown': message }]"
      role="status"
    >
      {{ message }}
    </p>
    <div
      class="hearts"
      aria-hidden="true"
    >
      <span
        v-for="heart in hearts"
        :key="heart.id"
        class="hearts__heart"
        :style="heart.style"
      >&lt;3</span>
    </div>
  </div>
</template>

<script setup>
import { onMounted, onUnmounted, ref } from 'vue'

const code = ['arrowup', 'arrowup', 'arrowdown', 'arrowdown', 'arrowleft', 'arrowright', 'arrowleft', 'arrowright', 'b', 'a']
const heartCount = 40
// Long enough for the slowest heart, 1s of delay and 4s of floating
const burstTime = 5000

const hearts = ref([])
const message = ref('')
let recentKeys = []
let timer

function between (min, max) {
  return min + Math.random() * (max - min)
}

function burst (text) {
  // One at a time, so clicking over and over doesn't pile them up
  if (hearts.value.length) return

  const startedAt = Date.now()

  hearts.value = Array.from({ length: heartCount }, (_, i) => ({
    id: `${startedAt}-${i}`,
    style: {
      left: `${between(2, 94)}%`,
      fontSize: `${between(1, 3)}rem`,
      animationDelay: `${between(0, 1)}s`,
      animationDuration: `${between(2.5, 4)}s`,
      '--rest': `${between(5, 90)}vh`,
      '--tilt': `${between(-25, 25)}deg`
    }
  }))

  message.value = text
  timer = setTimeout(() => {
    hearts.value = []
    message.value = ''
  }, burstTime)
}

function onKeydown ({ key }) {
  // Browser autofill can send a keydown with no key
  if (!key) return

  recentKeys = [...recentKeys, key.toLowerCase()].slice(-code.length)

  if (recentKeys.join() === code.join()) burst('+30 lives')
}

// The heart in the footer sets this off too
defineExpose({ burst })

onMounted(() => window.addEventListener('keydown', onKeydown))

onUnmounted(() => {
  window.removeEventListener('keydown', onKeydown)
  clearTimeout(timer)
})
</script>

<style scoped>
.hearts {
  inset: 0;
  overflow: hidden;
  pointer-events: none;
  position: fixed;
  z-index: 100;
}

.hearts__heart {
  animation: float-up linear both;
  color: var(--accent);
  font-weight: 700;
  position: absolute;
  top: 100%;
}

.message {
  left: 50%;
  margin: 0;
  pointer-events: none;
  position: fixed;
  top: 40%;
  transform: translate(-50%, -50%);
  z-index: 101;
}

.message--shown {
  background-color: var(--jet);
  border: 2px solid var(--accent);
  border-radius: 0.375rem;
  color: var(--white);
  font-size: 1.5rem;
  font-weight: 700;
  padding: 0.5rem 1.5rem;
  white-space: nowrap;
}

@keyframes float-up {
  from {
    opacity: 1;
    transform: translateY(0) rotate(0);
  }

  70% {
    opacity: 1;
  }

  to {
    opacity: 0;
    transform: translateY(-110vh) rotate(var(--tilt));
  }
}

/* The hearts fade in and out where they are instead of flying */
@media (prefers-reduced-motion: reduce) {
  .hearts__heart {
    animation-name: fade;
    top: var(--rest);
  }
}

@keyframes fade {
  from,
  to {
    opacity: 0;
  }

  50% {
    opacity: 1;
  }
}
</style>
