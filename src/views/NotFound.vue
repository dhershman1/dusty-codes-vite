<template>
  <section class="not-found txt-center">
    <pre
      class="not-found__kitten"
      aria-hidden="true"
    >{{ kitten }}</pre>
    <h2 class="amatic-sc-bold">
      404: Page not found
    </h2>
    <p>
      Kitten chaos achieved, this page was lost.
    </p>
    <router-link
      to="/"
      class="btn btn__primary btn--lg"
    >
      Take me home
    </router-link>
  </section>
</template>

<script setup>
const kitten = String.raw`
 /\_/\
( o.o )
 > ^ <`.slice(1)
</script>

<style scoped>
.not-found {
  align-self: center;
}

.not-found__kitten {
  color: var(--accent);
  display: inline-block;
  font-size: 2.5rem;
  line-height: 1.2;
  margin: 0 0 1rem;
  text-align: left;
}

.not-found p {
  font-size: 1.125rem;
  margin: 0.5rem 0 2rem;
}

.not-found .btn {
  display: inline-block;
}

.not-found .btn:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}
</style>
