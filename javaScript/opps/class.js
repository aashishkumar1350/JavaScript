class car{
    constructor(brand, milage){
        console.log("This is constructor")
        this.brand = brand;
        this.milage = milage;
    }

    start(){
        console.log("Start");
    }

    stop(){
        console.log("Stop");
    }

    setBrand(brand){
        this.brand = brand;
    }
}

let fortuner = new car("fortuner", 20);

let lexus = new car("lexus  ", 28);


