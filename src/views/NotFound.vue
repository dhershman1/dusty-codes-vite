<template>
  <section class="not-found txt-center">
    <pre
      class="not-found__kitten"
      aria-hidden="true"
    ><span class="orange"> /\_/\</span>
<span class="orange">(</span> o.o <span class="orange">)</span>
 &gt; ^ &lt;</pre>
    <h1 class="page-title amatic-sc-bold">
      404: Page not found
    </h1>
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

<style scoped>
.not-found {
  align-self: center;
}

/* The same orange and white cat as the link preview image. Its white fur uses the text color,
   so it shows up in light mode too */
.not-found__kitten {
  --orange: hsl(30, 95%, 62%);

  display: inline-block;
  /* Never wider than the screen, even with very large text */
  font-size: min(2.5rem, 14vw);
  line-height: 1.2;
  margin: 0 0 1rem;
  text-align: left;
}

.orange {
  color: var(--orange);
}

.not-found p {
  font-size: 1.125rem;
  margin: 0.5rem 0 2rem;
}

.not-found .btn {
  display: inline-block;
}

@media (prefers-color-scheme: light) {
  .not-found__kitten {
    --orange: hsl(28, 95%, 42%);
  }
}
</style>
