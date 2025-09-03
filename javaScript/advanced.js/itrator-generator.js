// generator itrator are the type of function but not excatly the function
// it take * symbol with the function keyword (function*)
// you have to call it again and again to call it 

function* numGenerator(){
    yield 1;
    yield 2;
    yield 3;
};

let gen = numGenerator();

console.log(gen.next().value)
console.log(gen.next().value)
console.log(gen.next().value)

console.log(gen.next().value) //if you called it 4th time it returns you undefined