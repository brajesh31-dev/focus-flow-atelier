import {ids,labels,compare,Editor} from './model.mjs';
const $=id=>document.getElementById(id),editor=new Editor(),buttons=new Map();
let trace=[],recording=false;
function drawTrace(){$('trace').replaceChildren(...trace.map((id,i)=>{let item=document.createElement('li');item.textContent=(i+1)+'. '+labels[id];return item}));$('trace-count').textContent=String(trace.length);}
function stopTrace(){recording=false;trace=[];drawTrace();}
for(let id of ids){let b=document.createElement('button');b.type='button';b.className='sample';b.dataset.id=id;let title=document.createElement('strong');title.textContent=labels[id];let detail=document.createElement('small');b.append(title,detail);b.addEventListener('focus',()=>{if(recording){trace.push(id);if(trace.length>24)trace.shift();drawTrace();}});b.addEventListener('click',()=>{$('activation').textContent=labels[id]+' activated locally.';});buttons.set(id,{b,detail});}
function render(){let c=compare(editor.dom,editor.visual);$('mismatches').textContent=String(c.mismatches);$('inversions').textContent=String(c.inversions);$('dom-order').textContent=editor.dom.map(v=>labels[v]).join(' → ');$('visual-order').textContent=editor.visual.map(v=>labels[v]).join(' → ');$('history').textContent=String(editor.history.length);$('undo').disabled=!editor.history.length;
 for(let id of editor.dom){let {b,detail}=buttons.get(id);let visual=editor.visual.indexOf(id)+1,dom=editor.dom.indexOf(id)+1;b.dataset.slot=String(visual);detail.textContent='Visual '+visual+' / DOM '+dom;$('samples').append(b)}
}
function change(changed){if(changed){stopTrace();render();$('status').textContent='Order changed. Begin a new trace.'}else $('status').textContent='Order unchanged.';}
$('earlier').addEventListener('click',()=>change(editor.move($('lane').value,$('item').value,-1)));
$('later').addEventListener('click',()=>change(editor.move($('lane').value,$('item').value,1)));
$('align-visual').addEventListener('click',()=>change(editor.align('visual')));
$('align-dom').addEventListener('click',()=>change(editor.align('dom')));
$('undo').addEventListener('click',()=>change(editor.undo()));
$('reset').addEventListener('click',()=>{editor.reset();$('lane').value='visual';$('item').value='title';stopTrace();render();$('activation').textContent='No sample activated.';$('status').textContent='Opening sequence restored.'});
$('start').addEventListener('click',()=>{stopTrace();recording=true;$('sentinel').focus();$('status').textContent='Trace ready. Press Tab to visit sample controls.'});
$('end').addEventListener('click',()=>{recording=false;$('status').textContent='Trace stopped.'});
render();drawTrace();
