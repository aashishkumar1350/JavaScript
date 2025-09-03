
// async is a function that use the awiat keyword to create the function 
// await holds to execute the some price of code while another code is executing
// await is used with async function 

async function ashu() {
    const wet = new Promise((resolve, reject) =>{
    setTimeout(() =>{
        resolve("27deg");
    }, 1000);
});

const ban = new Promise((resolve, reject)=>{
    setTimeout(()=>{
        resolve("21 deg");
    }, 3000);
});
    wet().then(alert);
}

ashu()