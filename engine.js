// Fleet Range — supply a fresh state object for each independent stream.
function score(input, s={}) {
  if(input.length!==3 || input.some(x=>!Number.isFinite(x)||Math.abs(x)>1e9||x<0)) throw Error('Check numeric fields and range');
  const [a,b,c]=input;
  
  let k=b*c/100;
  return [k,a-k,Math.max(0,8+k-a)]
}
if(typeof module!=='undefined')module.exports=score
