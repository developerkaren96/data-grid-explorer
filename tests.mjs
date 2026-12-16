import test from 'node:test';
import assert from 'node:assert/strict';
import * as core from './.test-build/core.js';
test('filters and sorts without mutating source',()=>{const rows=core.generateRows(10);const selected=core.selectRows(rows,'0001','','id',true);assert.equal(selected.length,1);assert.equal(rows[0].id,1);});
test('computes bounded windows',()=>{assert.deepEqual(core.windowRange(100,400,200,40,2),[8,17]);assert.deepEqual(core.windowRange(0,0,200,40),[0,0]);});
