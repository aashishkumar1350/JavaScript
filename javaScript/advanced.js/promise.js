// Promise are the asynchronouse behaviour in js. that means no synchronization.. Not in the sequential
// example likes "networking call, writing to the function, timer functions" you can create a
// asychronouse behaciour in js using the Promises. Promises takes a function when they create..
// promise takes two parametters which is "resolve , reject";
// vvimp ---- promise have 3 states which is (1. Pending , 2. resolve 3. reject)

function fetchData() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      let success = false;
      if (success) {
        resolve("Data is fetched");
      } else {
        reject("data is rejected");
      }
    }, 4000);
  });
}
// its when data is pending
// let fetch = fetchData();
// console.log(fetch);

// using the catch and then function
// if success == true then funtion of not equal catch() function
fetchData()
   .then((data) => console.log(data) )
.catch((error) => console.log(error));
