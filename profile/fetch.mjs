import { mkdir, writeFile } from 'node:fs/promises'
import { execFileSync } from 'node:child_process'
import config from './config.json' with { type: 'json' }

const token = process.env.GITHUB_TOKEN
const preview = process.argv.includes('--local-preview') && !process.env.CI
if (!token && !preview) {
  console.log('No GITHUB_TOKEN. Keeping the last successful snapshot.')
  process.exit(0)
}

const query = `query Profile($login: String!, $after: String) {
  user(login: $login) {
    followers { totalCount }
    contributionsCollection {
      totalCommitContributions totalPullRequestContributions totalIssueContributions
      contributionCalendar { weeks { contributionDays { date contributionCount } } }
    }
    repositories(first: 50, after: $after, privacy: PUBLIC, isFork: false, ownerAffiliations: OWNER) {
      pageInfo { hasNextPage endCursor }
      nodes {
        stargazerCount
        languages(first: 100, orderBy: {field: SIZE, direction: DESC}) {
          totalSize
          edges { size node { name } }
        }
      }
    }
  }
}`

async function page(after) {
  const variables = { login: config.username, after }
  const body = JSON.stringify({query, variables})
  if (preview) {
    const output = execFileSync('gh', ['api', 'graphql', '--input', '-'], {input:body})
    return JSON.parse(output).data.user
  }
  const response = await fetch('https://api.github.com/graphql', {
    method:'POST', headers: {Authorization: 'Bearer ' + token, 'Content-Type':'application/json'},
    body, signal: AbortSignal.timeout(45000)
  })
  if (!response.ok) throw Error('GitHub HTTP ' + response.status)
  const result = await response.json()
  if (result.errors?.length) throw Error(result.errors.map(e => e.message).join(', '))
  return result.data.user
}

let after = null, user
const repos = []
do {
  user = await page(after)
  repos.push(...user.repositories.nodes)
  const info = user.repositories.pageInfo
  after = info.hasNextPage ? info.endCursor : null
} while (after)

const collection = user.contributionsCollection
const days = collection.contributionCalendar.weeks.flatMap(w => w.contributionDays)
  .map(d => [d.date, d.contributionCount])
if (days.length < 360 || !repos.length) throw Error('Incomplete GitHub data')
const sizes = new Map()
for (const repo of repos) {
  let remaining = repo.languages.totalSize
  for (const {size, node} of repo.languages.edges) {
    sizes.set(node.name, (sizes.get(node.name) ?? 0) + size)
    remaining -= size
  }
  if (remaining > 0) sizes.set('Other', (sizes.get('Other') ?? 0) + remaining)
}
const snapshot = {
  username: config.username, preview, days, sizes: Object.fromEntries(sizes),
  followers: user.followers.totalCount, repos: repos.length,
  stars: repos.reduce((s,r) => s + r.stargazerCount, 0),
  commits: collection.totalCommitContributions, prs: collection.totalPullRequestContributions,
  issues: collection.totalIssueContributions
}
await mkdir(new URL('data/', import.meta.url), {recursive:true})
await writeFile(new URL('data/github.json', import.meta.url), JSON.stringify(snapshot))
console.log('Calendar days:', days.length, 'Public source repositories:', repos.length)
