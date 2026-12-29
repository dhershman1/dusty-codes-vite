<template>
  <section class="about">
    <h1 class="page-title txt-center amatic-sc-bold">
      About Me
    </h1>
    <figure>
      <picture>
        <source
          srcset="/svgs/code-review-dark.svg"
          media="(prefers-color-scheme: dark)"
        >
        <img
          src="/svgs/code-review.svg"
          alt=""
        >
      </picture>
    </figure>
    <article>
      <p class="about__hello">
        Hi, I'm Dustin!
      </p>
      <p>
        I got into programming in an unexpected way: teaching myself Java to make Runescape bots and private servers, all in Notepad. I've been hooked ever since.
      </p>
      <p>
        These days I'm a full-stack engineer with over 12 years of experience, mostly working with JavaScript, TypeScript, Vue, Node.js, Ruby, and Python. Good friends and learning Haskell got me into functional programming and led me to Elm, which I now use to build my own apps.
      </p>
      <p>
        One of those is <a
          href="https://rebloom.tngl.sh/"
          target="_blank"
        >Rebloom<span class="sr-only"> (opens in a new tab)</span></a>, a blogging site for people who make things. It's private by default and built to be accessible, because I think software should be kind to the people using it and take away the worry about what happens to them and their data. Software can make life better, so long as we remember who we write it for.
      </p>
      <p>
        I've also always wanted to teach, and I got to spend three years as an instructor at Case Western Reserve University. I loved helping brand new people find what they enjoy about code, and I lived for the look on their face when it finally clicked.
      </p>
      <p>
        Away from the keyboard, I collect Yu-Gi-Oh and Pokémon cards, along with the retro games and tech I remember from being a kid. If there's a convention nearby, I'm probably there. I even built <a
          href="https://dhershman.tngl.io/con-goer/"
          target="_blank"
        >Con-Goer<span class="sr-only"> (opens in a new tab)</span></a> to keep my spending in check!
      </p>
      <p>
        Take a look at <router-link to="/apps">my apps</router-link> and <router-link to="/projects">open source work</router-link>, or come say hi on <a
          href="https://bsky.app/profile/dusty.codes"
          target="_blank"
        >Bluesky<span class="sr-only"> (opens in a new tab)</span></a> or <a
          href="https://www.linkedin.com/in/dustin-hershman/"
          target="_blank"
        >LinkedIn<span class="sr-only"> (opens in a new tab)</span></a>.
      </p>
    </article>
  </section>
</template>

<style scoped>
figure {
  margin: 0;
  text-align: center;
}

figure img {
  height: 18.75rem;
  max-width: 100%;
}

article {
  max-width: 40rem;
  margin: 0 auto;
}

.about p {
  font-size: 1rem;
}

.about .about__hello {
  font-size: 1.5rem;
  font-weight: 700;
}

.about p a {
  text-decoration: underline;
}
</style>
