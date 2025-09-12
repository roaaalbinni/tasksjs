//  1. in titlecase, the first letter of each word is capitalized, and all other letters are lowercase. Return the given string in titlecase.

// const convertToTitleCase = (str) => {
//     let res = "";
//     str = str.toLowerCase();
//     for (let i = 0; i < str.length; i++) {
//         if (i === 0 || str[i - 1] === " ") {
//             res += str[i].toUpperCase();
//         } else {
//             res += str[i];
//         }
//     }
        
//     return res;
    
// };
// console.log(convertToTitleCase("HELLO world"));


// 2. insert dashes - between each digit and return the newly formed string.
// const dashingNumbers = (num) => {
//     return num.toString().split("").join("-");
// };
// console.log(dashingNumbers(35678653));
    

// 3. Return the sum of the first and last element of an array

// const addListEnds = (arr) => {
//       return arr [0] + arr[arr.length - 1];
//   };
//  let numbers = [10, 20, 70];

//   console.log(addListEnds(numbers));


//  4. Return the sum of all even numbers from 1 to n in the given integer
// const addEvenNumbers = (n) => {
//     let sum = 0;
//     for (let i = 2; i <= n; i += 2) {
//         sum += i;
//     }
//     return sum;
// };
// console.log(addEvenNumbers(15));


// 5. Return the factorial of the input number
// const calculateFactorial = (n) => {
//     let res = 1;
//     for (let i = 1; i <= n; i++) {
//         res *= i;
//     }
//     return res;
// };
// console.log(calculateFactorial(8));


// 6. Return the average of all numbers in the array
//  const calculateAverage = (arr) => {
//      let sum = 0;
//      for (let i = 0; i < arr.length; i++) {
//          sum += arr[i];
//      }
//      return sum / arr.length;
// };
// let numbers = [10, 50, 60]

// console.log(calculateAverage(numbers));


// 7. if the array is sorted in ascending order return sorted otherwise return not sorted
// 8. if the string contains space return space otherwise return no space 
// 9. if the number is within the range of lowerLimit(inclusive) and upperLimit (inclusive), return yes otherwise return no
// 10. Given a number return the mean of all digits in it 
// 11. if the given string starts with a vowel return Vstart otherwise return Start
// 12. return the index of the first vowel in the giving string 
// 13. if the last item of an array is the same as the concatenation of all other items return Match otherwise return No match 
// 14. if the string is empty return Empty otherwise return Not Empty 
// 15.Return the nth triangular number 