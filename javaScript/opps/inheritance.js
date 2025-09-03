class person{
    eat(){
        console.log("eat")
    }

    sleep(){
        console.log("sleep")
    }
}

class sutdent extends person{
    work(){
        console.log("work doing")
    }
}

let obj = new sutdent();
