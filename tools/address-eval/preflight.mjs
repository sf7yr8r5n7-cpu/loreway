// Runs before a paid test, in a job that has no key. Stops unless the authorization is complete, has never been used, and the
// service's GitHub environment asks for a reviewer and accepts only main. Then the job that holds the key may start.
import path from 'node:path'; import { fileURLToPath } from 'node:url';
import { authorize, REPOSITORY, WORKFLOW } from './providers.mjs';
export async function preflight({ fetch = globalThis.fetch, env = process.env, today = new Date().toISOString().slice(0, 10) } = {}) { const p = env.PROVIDER, no = authorize(p, env, today, { key: false }); if (no) return no;
 const get = async u => { const r = await fetch('https://api.github.com/repos/' + REPOSITORY + u, { headers: { authorization: 'Bearer ' + env.GITHUB_TOKEN, accept: 'application/vnd.github+json' } }); if (!r.ok) throw Error(); return r.json(); };
 try { const e = await get('/environments/address-eval-' + p); if (!(e.protection_rules || []).some(r => r.type === 'required_reviewers' && (r.reviewers || []).length)) return 'the environment doesn’t ask for a reviewer'; if (!e.deployment_branch_policy) return 'the environment isn’t limited to main';
  const b = e.deployment_branch_policy.custom_branch_policies ? (await get('/environments/address-eval-' + p + '/deployment-branch-policies')).branch_policies || [] : []; if (b.length !== 1 || b[0].name !== 'main') return 'the environment isn’t limited to main';
  const title = 'Paid address test: ' + env.EVAL_AUTHORIZATION; for (let page = 1; page <= 10; page++) { const l = (await get(`/actions/workflows/${WORKFLOW}/runs?per_page=100&page=${page}`)).workflow_runs || []; if (l.some(r => String(r.id) !== env.GITHUB_RUN_ID && r.display_title === title)) return 'this authorization has already been used'; if (l.length < 100) return ''; } return 'too many earlier runs to check'; }
 catch { return 'the environment or earlier runs couldn’t be checked'; } }
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) { const no = await preflight(); console.log(no ? `STOPPED: ${no}.` : 'Authorization complete and unused.'); process.exitCode = no ? 3 : 0; }
