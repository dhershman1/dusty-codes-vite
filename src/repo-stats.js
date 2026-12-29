import { reactive } from 'vue'

// Kept outside the component, so coming back to the page doesn't ask for everything again
export const repoStats = reactive({ stars: {}, downloads: {} })

async function getJson (url) {
  const response = await fetch(url)

  if (!response.ok) throw new Error(`${url} responded with ${response.status}`)

  return response.json()
}

// GitHub and npm can both look up every library in a single request
async function loadStars (repos) {
  const query = repos.map(repo => `repo:dhershman1/${repo}`).join('+')
  const { items } = await getJson(`https://api.github.com/search/repositories?q=${query}&per_page=100`)

  repoStats.stars = Object.fromEntries(items.map(item => [item.name, item.stargazers_count]))
}

async function loadDownloads (repos) {
  const packages = await getJson(`https://api.npmjs.org/downloads/point/last-month/${repos.join()}`)

  repoStats.downloads = Object.fromEntries(repos.map(repo => [repo, packages[repo]?.downloads]))
}

export function loadRepoStats (repos) {
  const requests = []

  if (!Object.keys(repoStats.stars).length) requests.push(loadStars(repos))
  if (!Object.keys(repoStats.downloads).length) requests.push(loadDownloads(repos))

  // One can fail without the other, and the badges still work as links without their numbers
  return Promise.allSettled(requests)
}
