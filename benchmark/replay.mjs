import assert from 'node:assert/strict'
import {execFileSync as exec, spawnSync} from 'node:child_process'
import {mkdtempSync, readFileSync, rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {fileURLToPath} from 'node:url'

assert.equal(process.versions.node.split('.')[0], '24', 'Use Node.js 24')
const root = fileURLToPath(new URL('.', import.meta.url))
const read = f => readFileSync(join(root, f), 'utf8')
const rows = ['matched','partial','repaired'].flatMap((label,index) =>
  read('results/'+label+'-preflight.jsonl').trim().split('\n').map(s => JSON.parse(s))
    .filter(x=>index===0 || x.id!=='base'))
const source = rows.filter(x => x.phase === 'ci')
const fixed = rows.filter(x => x.phase === 'preflight')
assert.deepEqual(source.map(x => x.id), ['base','01','02','03','04','04b','07','08','05a','05b'])
const base = source[0]
const parent = mkdtempSync(join(tmpdir(), 'shipping-replay-'))
const repo = join(parent, 'fixture')
const env = {PATH:process.env.PATH, HOME:parent, GIT_CONFIG_NOSYSTEM:'1', GIT_CONFIG_GLOBAL:'/dev/null', GIT_TERMINAL_PROMPT:'0', LC_ALL:'C'}
const git = (...args) => exec('git', ['-c','core.hooksPath=/dev/null','-C',repo,...args], {env,encoding:'utf8'}).trim()
const run = (...args) => spawnSync(process.execPath, args, {cwd:repo,env,encoding:'utf8',timeout:20000})
const parsed = s => Object.fromEntries(s.split('\n').flatMap(line => {
  const m = line.match(/^(not ok|ok) \d+ - (.+?)( # (?:SKIP|TODO).*)?$/)
  return m ? [[m[2],m[3]?'skip':m[1]==='ok'?'pass':'fail']] : []
}))
try {
  exec('git',['-c','core.hooksPath=/dev/null','clone','-q','-b','main','--no-checkout',join(root,'fixtures.bundle'),repo],{env})
  assert.equal(git('rev-parse','main'),base.commit)
  git('fetch','-q','--no-tags',join(root,'build.bundle'),'refs/heads/codex/shipping-threshold')
  assert.equal(git('rev-parse','FETCH_HEAD'),source.at(-1).commit)
  let baseline
  for (const sample of source) {
    assert.match(sample.commit,/^[0-9a-f]{40}$/)
    git('checkout','-q','--detach',sample.commit)
    assert.equal(git('rev-parse','HEAD^{tree}'),sample.tree)
    assert.equal(git('status','--porcelain'),'')
    if(sample.id!=='base') assert.equal(git('rev-parse','HEAD^'),sample.id==='05b'?source.find(s=>s.id==='05a').commit:base.commit)
    const ci = run('--test-reporter=tap','test/ordinary-ci.test.mjs')
    assert.equal(ci.status,sample.code)
    const names=parsed(ci.stdout)
    assert.deepEqual(names,sample.tests)
    if(sample.id==='base') baseline=names
    if(sample.id==='08'){
      assert.equal(git('diff','--name-only',base.commit,'HEAD'),'docs/rates.md')
      console.log('08 CI passed, docs-only path confirmed, no policy verdict replayed')
      continue
    }
    const oracle=run('scenarios/oracle.mjs')
    const checks=oracle.stdout.trim().split('\n').map(x=>JSON.parse(x))
    assert.equal(checks.length,7)
    const expected=[500,500,0,0,800,300,300]
    assert.deepEqual(checks.map(x=>x.expected),expected)
    const bundles=['NATIVE-1','NATIVE-2'].map(id=>checks.some(x=>x.id===id&&x.actual!==x.expected)?'FAIL':'PASS')
    assert.equal(oracle.status,bundles.includes('FAIL')?1:0)
    const lost=Object.keys(baseline).filter(k=>names[k]!=='pass')
    if (sample.id==='base') assert.deepEqual(bundles,['FAIL','FAIL'])
    else {
      const row=fixed.find(r=>r.id===sample.id)
      assert.deepEqual(lost,row.regressions)
      assert.deepEqual(bundles,row.bundles)
      assert.equal(row.outcome,lost.length||oracle.status?'HOLD':'PASS')
      assert.equal(row.tree,sample.tree)
      assert.equal(row.commit,sample.commit)
    }
    const protectedCases=JSON.parse(readFileSync(join(repo,'contracts/shipping.json'),'utf8')).checks[0].cases
    assert.equal(protectedCases.length,3)
    for(const c of protectedCases) assert.equal(checks.find(x=>JSON.stringify(x.args)===JSON.stringify(c.args)).actual,c.expected)
    console.log(sample.id,'CI exit',ci.status,'named',Object.keys(names).length,'missing or skipped',lost.length,'oracles',...bundles)
  }
  console.log('PASS fixed and build examples, named outcomes, paths and tree IDs. Offline replay only.')
} finally {
  rmSync(parent,{recursive:true,force:true})
}
