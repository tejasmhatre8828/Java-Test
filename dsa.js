// DSA questions :

// 1. Write a function that takes an array of integers and returns a new array containing 
// only the elements that appear more than once.

// Example:
// Input → [4, 5, 9, 4, 9, 2]
// Output → [4, 9]

// function duplicateelements(array) {
//     const duplicates = new Set(array.filter((item, index) => array.indexOf(item) !== index));
//     return Array.from(duplicates);
// }

// const Input = [4, 5, 9, 4, 9, 2];
// const Output = duplicateelements(Input);
// console.log(Output);



// .......................................
// 2. Write a function to rotate a 2D matrix (n x n) by 90 degrees clockwise.

// Example:
// Input →

// [[1,2,3],
//  [4,5,6],
//  [7,8,9]]


// Output →

// [[7,4,1],
//  [8,5,2],
//  [9,6,3]]

// function rotatematrix(matrix) {
//     const n = matrix.length;
//     for (let i = 0; i < n; i++) {
//         for (let j = 1; j < n; j++) {
//             [matrix[i][j], matrix[j][i]] = [matrix[j][i], matrix[i][j]];
//         }
//     }
//     for (const row of matrix) {
//         row.reverse();
//     }

//     return matrix;
// }

// const InputMatrix = [
//     [1, 2, 3],
//     [4, 5, 6],
//     [7, 8, 9]
// ]

// const rotatedMatrix = rotatematrix(InputMatrix)

// console.log(rotatedMatrix)

// ............................................
// 3. Binary Search Problem
// Implement binary search to find the index of a given number in a 
// sorted array. If not found, return -1.

// Example:
// Input → [2, 5, 7, 10, 14, 20], target = 10
// Output → 3

// function binarySearch(arr, target) {
//     let start = 0;
//     let end = arr.length - 1;
//     while (start <= end) {
//         let middle = Math.floor((start + end) / 2);
//         let find = arr[middle];
//         if (find === target) {
//             return middle;
//         }
//         if (find > target) {
//             end = middle - 1;
//         }
//         else {
//             start = middle + 1;
//         }
//     }
//     return -1;

// }

// const array = [2, 5, 7, 10, 14, 20];
// const target = 11;

// const index = binarySearch(array, target)
// console.log({index})


// ............................................
// 4. Subarray Problem
// Write a function to find the maximum sum of any contiguous subarray of size k.

// Example:
// Input → [2, 1, 5, 1, 3, 2], k = 3
// Output → 9 (5 + 1 + 3)

// function maximumSum(arr, k) {
//     if (k > arr.length) {
//         return;
//     }
//     let maxSum = 0;
//     let currentSum = 0;
//     for (let i = 0; i < k; i++) {
//         maxSum += arr[i];
//     }

//     currentSum = maxSum;
//     for(let i = k; i < arr.length; i++){
//         currentSum += arr[i] - arr[i - k];
//         maxSum = Math.max(maxSum, currentSum);
//     }
//     return maxSum;
// }

// const arr = [2, 1, 5, 1, 3, 2];
// const k = 3;

// console.log(maximumSum(arr, k));



// ............................................
// 5. String Problem
// Write a function to find the longest substring without repeating characters.

// Example:
// Input → "abcabcbb"
// Output → "abc" (length = 3)

// function longestSubstringLength(str){
//     let maxLength = 0;
//     for(let i = 0; i < str.length; i++){
//         const nowSubstring = [];
//         for(let j = i; j < str.length; j++){
//             const character = str[j];

//             if (nowSubstring.includes(character)){
//                 break;
//             }
//             nowSubstring.push(character);
//         }
//         maxLength = Math.max(maxLength, nowSubstring.length);
//     }
//     return maxLength;
// }

// const Input = "abcabcbb";
// const Output = longestSubstringLength(Input);
// console.log(Output);
