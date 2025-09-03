// callback is a function that pass as an argument in another function


function hello(){
    console.log("Hello!")
};

function goodBy(){
    console.log("goodBye!");
}

hello(goodBy());


//2nd function start


function sum(callback, x, y ){
    let result = x + y;
    callback(result);
}

function display(result){
    console.log(result);
}

sum(display, 5,6);

//3rd start

function add(callback, x, y){
    let mul = x * y;
    callback(mul);
}

function show(mul){
    console.log(mul);
};

add(show, 9,3);