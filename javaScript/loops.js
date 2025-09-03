// let a = "hello";
// for(let i=1; i<=5; i++){
//     console.log(a);
// }

// let a = 1;
// for(let i=0; i<=10; i++){
//     console.log(a+i)
// }

// let num = 3;
// for(let i=1; i<=10; i++){
//     console.log(num * i)
// }

// for in loop
// for in loop is used in the object cause it returns the key value pair 
let obj = {
    name : "aashish", 
    age : 21,
    aim : "want to become a rich in life"
};

for(const key in obj){
    const element = obj[key];
    console.log(element);
}

//while loop 

let a = 1;
while(a<10){
    console.log(a);
    a++;
}

// do while loop
// do while executes the code atleast one time

let  b= 1
do{
   console.log(b);
   b++;
}while(a<10);




