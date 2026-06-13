// -------------1-------------
// new Promise((resolve) => {
//   setTimeout(() => {
//     resolve("Success!");
//   }, 2000); }) 
//   .then((message) => {
//     console.log(message); 
//     console.log(5)
//     return (5);
//   })
//   .then((num) => {
//     console.log(num * 10); 
//   });

// -------------2---------------
// const promise = new Promise((resolve, reject) => {
//     setTimeout(() => {
//         reject("Failed!");
//     }, 1000);
// });

// promise.catch((error) => {
//     console.log(error.toUpperCase());
// })

//     .finally(() => {
//         console.log("Operation completed.");
//     });

// ---------------3--------------
// async function getUser() {
//     const user = await new Promise((resolve) => {
//         setTimeout(() => {
//             resolve({ id: 1, name: "Alice" });
//         }, 1500);
//     });
//   console.log(user);
// }
// getUser()
// ----------------4-------------
// let checkAge = (age) => {
//     try {
//         if (age < 18) {
//             throw new Error("Access denied");
//         }
//         console.log("Access granted");
//     }
//     catch (error) {
//         console.log(error.message);
//     }
//     finally {
//         console.log("Cleaning up...");
//     }
// }
// checkAge(17);

// ----------------5-------------
// let divide=(a, b)=> {
//     return new Promise((resolve, reject) => {
//         if (b === 0) {
//             reject(new Error("Division by zero"));
//         } else {
//             resolve(a / b);
//         }
//     });
// }
// divide(10, 2)
//     .then(result => console.log(result))
//     .catch(error => console.log(error.message));

// ---------------6---------------
// let doubleValue = (a) => {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve(a * 2);
//         }, 500);
//     })

// }
// doubleValue(2)
//     .then(result => doubleValue(result))
//     .then(result => doubleValue(result))
//     .then(result => {
//         console.log("Final Result:", result); });   

// ----------------7-------------
// async function fetchData() {
//     try {
//         const data = await new Promise((resolve, reject) => {
//             setTimeout(() => {
//                 reject("Network error");
//             }, 1000);
//         });
//         console.log(data);
//     } catch (error) {
//         console.log("Error:", error);
//     }
// }
// fetchData();

// ----------------8-------------
// let firstTask = () => {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve("First");
//         }, 1000);
//     });
// }

// let secondTask = () => {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve("Second");
//         }, 2000);
//     });
// }

// async function runTasks() {
//     const result1 = await firstTask();
//     console.log(result1);

//     const result2 = await secondTask();
//     console.log(result2);
// }
// runTasks();

// ----------------9-------------
// let calculator = (a, b, operator) => {
//     return new Promise((resolve, reject) => {
//         switch (operator) {
//             case "+":
//                 resolve(a + b);
//                 break;
//             case "-":
//                 resolve(a - b);
//                 break;
//             case "*":
//                 resolve(a * b);
//                 break;
//             case "/":
//                 if (b === 0) {
//                     reject("Cannot divide by zero");
//                 } else {
//                     resolve(a / b);
//                 }
//                 break;
//             default:
//                 reject("Invalid operator");
//         }
//     });
// }
// calculator(10, 5, "/")
//     .then(result => console.log("Result:", result))
//     .catch(error => console.log("Error:", error));
// ----------------10------------
// let getUsers=()=>{
//     return new Promise((resolve, reject) => {
//         const users = [
//            {Name : "BOB"},
//            {Class : "12th"},
//            {RollNumber : "22"},
//         ];
//         resolve(users);
//     });
// }
// getUsers()
//     .then(users => {
//         console.log(users);
//     })
//     .catch(error => {
//         console.log(error);
//     });