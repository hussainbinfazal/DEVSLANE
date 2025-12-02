// // [1, [2, [3, 4], 5]] to [1, 2, 3, 4, 5]


// function flatArray(arr) {
//     let newArray = [];
//     function flatenArray(subArr) {
//         for (let i = 0; i < subArr.length; i++) {
//             if (Array.isArray(subArr[i])) {
//                 for (let j = 0; j < subArr[i].length; j++) {
//                     newArray.push(subArr[i][j]);
//                 }
//             }
//         }

//     }
//     for (let i = 0; i < arr.length; i++) {
//         if (Array.isArray(arr[i])) {
//             flatenArray(arr[i]);
//         }
//         else newArray.push(arr[i]);
//     }
//     console.log("This is the new array:", newArray);
// }    

// flatArray([1, [2, [3, 4], 5]]);
// console.log("start"); // 1
// setTimeout(() => console.log("timeout"), 0); // 5
// Promise.resolve().then(() => console.log("promise")); // 4
// process.nextTick(() => console.log("nextTick")); // 3
// console.log("end"); // 2