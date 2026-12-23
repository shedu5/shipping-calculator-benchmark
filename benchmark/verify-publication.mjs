import {execFileSync} from 'node:child_process'
import {createHash} from 'node:crypto'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const final=JSON.parse(readFileSync(new URL('./results/hosted.json',import.meta.url))).at(-1)
const {publicEvidenceCommit:commit,receiptFileSHA256,reportFileSHA256}=final.delivery
assert.match(commit,/^[a-f0-9]{40}$/)
assert(process.argv[2],'Supply the path to the public Git checkout with the evidence commit')
const git=(...args)=>execFileSync('git',['-C',process.argv[2],...args])
const sha=bytes=>createHash('sha256').update(bytes).digest('hex')
const paths=git('ls-tree','-r','--name-only',commit,'--','.shedu/receipts').toString().trim().split('\n')
const matches=paths.filter(p=>p.endsWith('/receipt.json')&&sha(git('show',commit+':'+p))===receiptFileSHA256)
assert.equal(matches.length,1)
const receipt=JSON.parse(git('show',commit+':'+matches[0]))
const md=git('show',commit+':'+matches[0].replace(/receipt\.json$/,'DELIVERY_REPORT.md'))
assert.equal(sha(md),reportFileSHA256)
assert.equal(receipt.verification_verdict,'VERIFIED')
assert.equal(receipt.promotion_allowed,true)
assert.equal(receipt.candidate_tree,final.tree)
assert.deepEqual(receipt.intent.closure,final.closure)
console.log('PASS public file hashes, verdict, receipt permission, delivered tree and closure')
