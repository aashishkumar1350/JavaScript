// Callback function 
// jaavascript a single threaded language hai.. iska matlab y ek time par ek hi
// task ko execute kar sakti hai.. callback function jo rest function ya code ko ek
// tas ki queue mai dal deta hai.. or step by step execute karta hai..

function ahsu(){
    setTimeout(()=>{
        console.log("aashish");
    }, 2000);
};

ahsu();

console.log("hii");

function simi(){
    setTimeout(() =>{
        console.log("Simran");
    }, 5000);
};

simi();

console.log("Welcome to the event loop")