export const ids=Object.freeze(['title','summary','details','preview','confirm','finish']);
export const labels=Object.freeze({title:'Title',summary:'Summary',details:'Details',preview:'Preview',confirm:'Confirm',finish:'Finish'});
function valid(order){return Array.isArray(order)&&order.length===ids.length&&new Set(order).size===ids.length&&order.every(v=>ids.includes(v));}
export function compare(dom,visual){if(!valid(dom)||!valid(visual))throw Error('Invalid order');let ranks=new Map(visual.map((v,i)=>[v,i])),mismatches=0,inversions=0;for(let i=0;i<dom.length;i++){if(dom[i]!==visual[i])mismatches++;for(let j=i+1;j<dom.length;j++)if(ranks.get(dom[i])>ranks.get(dom[j]))inversions++}return {mismatches,inversions,aligned:mismatches===0};}
export function move(order,id,direction){if(!valid(order)||!ids.includes(id)||![1,-1].includes(direction))throw Error('Invalid move');let next=order.slice(),from=next.indexOf(id),to=from+direction;if(to>=0&&to<next.length)[next[from],next[to]]=[next[to],next[from]];return next;}
export class Editor{constructor(){this.reset()}reset(){this.dom=ids.slice();this.visual=ids.slice();this.history=[]}
 set(dom,visual){compare(dom,visual);if(dom.every((v,i)=>v===this.dom[i])&&visual.every((v,i)=>v===this.visual[i]))return false;this.history.push({dom:this.dom.slice(),visual:this.visual.slice()});if(this.history.length>32)this.history.shift();this.dom=dom.slice();this.visual=visual.slice();return true}
 move(kind,id,direction){if(kind==='dom')return this.set(move(this.dom,id,direction),this.visual);if(kind==='visual')return this.set(this.dom,move(this.visual,id,direction));throw Error('Invalid lane');}
 align(kind){if(kind==='dom')return this.set(this.visual,this.visual);if(kind==='visual')return this.set(this.dom,this.dom);throw Error('Invalid lane');}
 undo(){if(!this.history.length)return false;let prior=this.history.pop();this.dom=prior.dom;this.visual=prior.visual;return true}}
