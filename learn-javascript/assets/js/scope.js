// Local/Function scope: var, let, const.
// Global scope: var, let, const
// Block scope: let, const

// global scope
const a = 1; 
let b = 1;
var c = 2;

function abc() {
  // function scope
  // const a = 1; 
  // let b = 1;
  // var b = 2;
}


// try case
try {
  const a = '2'
} catch {}
console.log('aaa: ', a)
// if {} else {}
// switch case