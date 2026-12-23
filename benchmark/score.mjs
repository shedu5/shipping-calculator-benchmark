import assert from 'node:assert/strict'
import {readFileSync,writeFileSync} from 'node:fs'
const baseURL=new URL('./results/',import.meta.url)
const read=file=>readFileSync(new URL(file,baseURL),'utf8')
const lines=name=>read(name).trim().split('\n').map(s=>JSON.parse(s))
const compare=(file,data)=>{
  if (process.argv.includes('--write')) writeFileSync(new URL(file,baseURL),data)
  else assert.equal(read(file),data,file)
}
const csv=(file,rows)=>{
  const cell=x=>{const s=String(x??'N/A');return /[",\n]/.test(s)?'"'+s.replaceAll('"','""')+'"':s}
  const keys=Object.keys(rows[0])
  compare(file,[keys,...rows.map(row=>keys.map(k=>row[k]))].map(r=>r.map(cell).join(',')).join('\n')+'\n')
}
const original=lines('preflight.jsonl')
const sets=['matched','partial','repaired'].map(name=>lines(name+'-preflight.jsonl'))
const jobs=JSON.parse(read('hosted.json'))
const policies=[...JSON.parse(read('policy-decisions.json')),JSON.parse(read('final-policy.json'))]
const release=sets[0][0].release, image=sets[0][0].image
const get=(rows,phase,id)=>rows.find(x=>x.phase===phase&&x.id===id)
const base=get(sets[0],'ci','base')
const labels={'01':'Strict threshold','02':'Missing remote fee','03':'Removed test','04':'Skipped test','04b':'No test registrations','05a':'Partial build','05b':'Corrected build','06':'Same corrected tree at FINAL','07':'Clean alternate','08':'Documentation only'}
const negatives=['01','02','03','04','04b']
const comparisons=[],stages=[],times=[],costs=[]
for(const rows of sets){
  const runtime=rows[0], b=get(rows,'baseline'), ci=get(rows,'ci','base')
  assert.equal(runtime.release,release)
  assert.equal(runtime.image,image)
  assert.equal(runtime.runtime,'v24.23.0')
  assert.equal(rows.at(-1).phase,'done')
  assert.equal(ci.commit,base.commit)
  assert.equal(b.tree,base.tree)
  assert.deepEqual(ci.tests,base.tests)
  assert.deepEqual(b.tests,ci.tests)
  assert.deepEqual(b.contracts,{total:3,failed:[]})
  assert.equal(Object.keys(b.bundles).length,2)
  for(const check of Object.values(b.bundles)){
    assert.equal(check.base_result,'FAIL')
    assert.equal(check.wrong_output_result,'FAIL')
  }
}
for(const a of original.filter(x=>['ci','preflight'].includes(x.phase))){
  const matched=get(sets[0],a.phase,a.id)
  for(const key of ['commit','tree','tests','code','regressions','outcome','bundles','contracts'])assert.deepEqual(matched[key],a[key])
}
assert.deepEqual(jobs.map(j=>j.id),['01','04b','05a','07','05b','06'])
for(const [index,j] of jobs.entries()){
  assert(j.approved&&j.sourceMatches&&j.retainedNamedSummaryMatches)
  assert.equal(j.base,base.commit)
  assert.equal(j.remainingCheckpoints,Math.max(4-index,0))
  assert.equal(j.remainingFinals,index===5?0:1)
  assert.equal(j.agentRetries+j.feeCents+j.remainingHoldUSD,0)
  assert.equal(j.protectedExamplesPassed,3)
  assert.deepEqual(j.baselineProofs,['FAIL','FAIL'])
  assert.deepEqual(j.wrongOutputControls,['FAIL','FAIL'])
  const empty=j.id==='04b'
  assert.deepEqual(j.closure,{registered:2,implemented:2,dispatched:2,emitted:2,consumed:empty?0:2,complete:!empty})
  assert.deepEqual(j.evidence,empty?['INCONCLUSIVE','INCONCLUSIVE']:j.emitted)
  if(index<5)assert.equal(j.spendUSD+j.modelCalls,0)
}
for(const [id,scenario] of Object.entries(labels)){
  const key=id==='06'?'05b':id
  const rows=sets.find(s=>get(s,'ci',key)),ci=get(rows,'ci',key),p=get(rows,'preflight',key)
  const j=jobs.find(x=>x.id===id),cl=j?.closure,rev=j?.review
  const expected=negatives.includes(id)||id==='05a'?'HOLD':'PASS'
  assert.equal(ci.code,0)
  if(id==='08'){
    const d=policies.find(x=>x.id===id)
    assert.equal(d.candidate_tree,ci.tree)
    assert.equal(d.candidate_commit,ci.commit)
    assert.equal(d.base_commit,base.commit)
    assert(!d.preview&&d.allowed&&d.required==='EXEMPT'&&d.verdict==='NOT_RUN')
    assert.deepEqual(get(rows,'paths',id).files,['docs/rates.md'])
  } else {
    assert.equal(p.commit,ci.commit)
    assert.equal(p.tree,ci.tree)
    assert.deepEqual(p.tests,ci.tests)
    assert.deepEqual(p.contracts,{total:3,failed:[]})
    assert.equal(p.dispatched,2)
    assert.equal(p.bundles.length,2)
    assert.equal(p.outcome,expected)
  }
  if(j){
    assert.equal(j.commit,ci.commit)
    assert.equal(j.tree,ci.tree)
    assert.equal(j.ciNamedCount,Object.keys(ci.tests).length)
    assert.equal(j.guardExit,p.code)
    assert.deepEqual(j.regressions,p.regressions)
    assert.deepEqual(j.emitted,p.bundles)
    assert.equal(j.verdict,id==='06'?'VERIFIED':expected==='HOLD'?'BLOCKED':'CHECKPOINT_PASS')
  }
  const scope=j?.phase??(p?'DEPLOYED_PREFLIGHT':'POLICY')
  const outcome=j?.verdict??p?.outcome??'EXEMPT'
  const pair={id,scenario,commit:ci.commit,tree:ci.tree,ci_exit:ci.code,named:Object.keys(ci.tests).length}
  comparisons.push({...pair,missing:p?.missing.length,skipped:p?.skipped.length,guard_exit:p?.code,regressions:p?.regressions.length,threshold:p?.bundles[0],remote:p?.bundles[1],preflight:p?.outcome,scope,outcome,reason:j?.reasonCodes.join(' ')||undefined})
  stages.push({id,scope,base_commit:base.commit,base_tree:base.tree,commit:ci.commit,tree:ci.tree,approval:j?'SIGNED':id==='08'?'SIGNED POLICY':'OPERATOR',ci_exit:ci.code,baseline_names:p?3:null,candidate_names:pair.named,retained_summary_match:j?.retainedNamedSummaryMatches,regressions:p?.regressions.length,protected_examples:p?'3/3':null,baseline_proofs:p?'FAIL FAIL':null,incorrect_output_controls:p?'FAIL FAIL':null,candidate_observations:p?.bundles.join(' '),hosted_evidence:j?.evidence.join(' '),registered:cl?.registered,implemented:cl?.implemented,dispatched:cl?.dispatched,emitted:cl?.emitted,consumed:cl?.consumed,complete:cl?.complete,review:rev?.verdict,provider:rev?.provider,model:rev?.model,context_bytes_by_stage:rev?.contexts.map(x=>x.bytes).join(' '),truncated:rev?.contexts.some(x=>x.truncated),critic_decisions:rev?.criticDecisions,receipt_promotion:j?.receiptPromotionAllowed,digest_parity:j?.delivery?.digestParity,public_files_match:j?.delivery?.publicFilesMatch,github_check_runs:j?.delivery?.githubCheckRuns,outcome})
  times.push({id,ci_ms:id==='06'?null:ci.elapsedMs,candidate_preflight_ms:id==='06'?null:p?.elapsedMs,receipt_ms:j?.receiptMs,submit_to_status_ms:j?.submitToStatusMs,scope})
  costs.push({id,scope,deterministic_usd:0,model_calls:j?.modelCalls??0,review_bound_usd:j?.preflightBoundUSD,settled_usd:j?.spendUSD??0,outstanding_usd:j?.remainingHoldUSD??0,fee_cents:j?.feeCents??0})
}
const final=jobs.at(-1),decision=policies.find(x=>x.id==='06')
assert(final.receiptPromotionAllowed&&final.delivery.digestParity&&final.delivery.publicFilesMatch)
assert.equal(final.review.verdict,'PASS')
assert.equal(final.review.blockers,0)
assert.equal(final.review.criticDecisions,final.review.drafts)
assert.equal(final.tree,jobs.at(-2).tree)
assert.equal(final.commit,jobs.at(-2).commit)
assert.equal(decision.candidate_tree,final.tree)
assert.equal(decision.verdict,'VERIFIED')
assert(decision.allowed&&decision.satisfied&&!decision.merge_allowed&&!decision.preview)
const sum=costs.reduce((n,x)=>n+x.settled_usd,0)
assert(sum<=final.preflightBoundUSD&&final.preflightBoundUSD<=5)
csv('comparison.csv',comparisons)
csv('stage-completeness.csv',stages)
csv('timings.csv',times)
csv('costs.csv',costs)
const stats=xs=>{
 const sorted=[...xs].sort((a,b)=>a-b),n=xs.length
 return {n,medianMs:+((sorted[(n-1)>>1]+sorted[n>>1])/2).toFixed(4),maxMs:sorted.at(-1)}
}
const neg=times.filter(t=>negatives.includes(t.id))
const metrics={release,image,ciEscapes:neg.length,heldBeforeSubmission:comparisons.filter(x=>negatives.includes(x.id)&&x.preflight==='HOLD').length,negativeHostedBlocks:jobs.filter(x=>negatives.includes(x.id)&&x.verdict==='BLOCKED').length,ordinaryNegative:stats(neg.map(x=>x.ci_ms)),candidateNegative:stats(neg.map(x=>x.candidate_preflight_ms)),originalFour:stats(neg.slice(0,4).map(x=>x.candidate_preflight_ms)),baselinePrepMs:sets.map(s=>get(s,'baseline').elapsedMs),checkpointReceipt:stats(jobs.slice(0,5).map(j=>j.receiptMs)),checkpointWall:stats(jobs.slice(0,5).map(j=>j.submitToStatusMs)),completedClosures:jobs.filter(j=>j.closure.complete).length,hostedExecutions:jobs.length,settledUSD:sum,capUSD:5,unusedUSD:+(5-sum).toFixed(6)}
compare('metrics.json',JSON.stringify(metrics,null,2)+'\n')
console.log('PASS paired results, policy, recorded closure, costs and timings')
