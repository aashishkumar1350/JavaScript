// Clouser are the function that are remmermber the enviornment where they are decleared.. 
//Function can pass as the variable 

function outer(){
    let counter = 4;
    return function(){
        counter ++;
        return counter;
    }
}

// how many times you call this function.. The counter is increased by "ONE"
let increment = outer();
console.log(increment())

// 2nd 

function add(a,b){
    let result ;
    return function(){
        result = a + b ;
        return result;
    }
}

let outcome = add(4,6);
console.log(outcome())