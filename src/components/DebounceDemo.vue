<template>
  <!-- Counting on the wrapper lets v-debounce hear each keystroke before the count re-renders the input -->
  <div
    class="demo"
    @input="changes++"
  >
    <label for="debounce-demo">Try it, type something</label>
    <input
      id="debounce-demo"
      v-debounce:500ms="onDebounced"
      debounce-events="input"
      class="demo__input"
      type="text"
      autocomplete="off"
      placeholder="Type quickly, then stop"
    >
    <dl class="demo__counts">
      <div>
        <dt>Times you typed</dt>
        <dd>{{ changes }}</dd>
      </div>
      <div>
        <dt>Times the code ran</dt>
        <dd
          :key="runs"
          :class="{ 'demo__ran': runs > 0 }"
        >
          {{ runs }}
        </dd>
      </div>
    </dl>
    <code class="demo__code">&lt;input v-debounce:500ms="search"&gt;</code>
    <p
      class="sr-only"
      role="status"
    >
      {{ announcement }}
    </p>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import vueDebounce from 'vue-debounce'

const vDebounce = vueDebounce()

const changes = ref(0)
const runs = ref(0)
const announcement = ref('')

function onDebounced () {
  runs.value++
  announcement.value = `Times you typed: ${changes.value}. Times the code ran: ${runs.value}.`
}
</script>

<style scoped>
.demo {
  display: grid;
  gap: 0.75rem;
}

.demo label {
  font-weight: 700;
}

.demo__input {
  background: none;
  border: 1px solid currentColor;
  border-radius: 0.375rem;
  box-sizing: border-box;
  color: inherit;
  font: inherit;
  padding: 0.7rem;
  width: 100%;
}

.demo__input::placeholder {
  color: inherit;
  opacity: 0.7;
}

.demo__input:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.demo__counts {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 2rem;
  margin: 0;
}

.demo__counts dt {
  font-size: 0.875rem;
}

.demo__counts dd {
  display: inline-block;
  font-size: 1.75rem;
  font-weight: 700;
  margin: 0;
}

.demo__ran {
  animation: ran 0.3s ease-out;
}

.demo__code {
  font-size: 0.875rem;
  overflow-wrap: anywhere;
}

@keyframes ran {
  from {
    color: var(--accent);
    transform: scale(1.5);
  }
}

@media (prefers-reduced-motion: reduce) {
  .demo__ran {
    animation: none;
  }
}
</style>
