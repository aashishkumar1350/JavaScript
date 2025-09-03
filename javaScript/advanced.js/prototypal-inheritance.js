function person(name){
    this.name = name;
}

person.prototype.greet = function (){
    console.log(`my name is ${this.name}`)
}

let aashish = new person("aashish");
aashish.greet();