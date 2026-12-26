'use strict';
// The recovered app clones plain JSON question records, not platform objects.
const cloneQuestionRecords=(value)=>JSON.parse(JSON.stringify(value));
if(!Array.prototype.flatMap)Object.defineProperty(Array.prototype,'flatMap',{value:function(callback,self){return [].concat(...this.map(callback,self));},writable:true,configurable:true});
