// prototypes are the external properties..example

// first object
const std ={
    calTax : function(){
        console.log("Tax is 10%")
    }
};

// second object
const aashish ={
    salary : 3000
};

const jatin ={
    salary : 2000
}
// jab 2 object mai same name ke function honge to priorty usko milegi jo object ka apna funtion hai..
const bhumi ={
    salary: 4000,
    calTax (){
        console("Tax is 20%")
    }
}

// we created a prototype.. and now the std2 can access the funtion which is creted in the std
// In simple words hum dusre class or object ke funtion or properties ko use kar sakte hai using the protypes..

// you don't need to create seperate funtion.. 

aashish.__proto__ = std;
jatin.__proto__ = std;
bhumi.__proto__ = std;