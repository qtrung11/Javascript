// shadow/deep clone or shadow/deep copy

/* shadow clone or shadow copy
A shallow copy of an object is a copy whose properties, and share the same references

deep copy
A deep copy of an object is a copy whose properties do not share the same references
*/
const objectA = {
  first_name: 'tony',
  last_name: 'nguyen',
  city: {
    name: 'tony'
  }
}

const objectC = { 
  first_name: 'tony',
  last_name: 'nguyen',
  city: {
    name: 'tony'
  }
};

function compare(paramA, paramB) {
  return paramA.first_name === paramB.first_name && paramA.last_name === paramB.last_name && paramA.city === paramB.city
}


console.log('shadow copy: ',compare(objectA, objectC))
