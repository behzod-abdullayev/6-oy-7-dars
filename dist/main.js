"use strict";
// 1-masala
Object.defineProperty(exports, "__esModule", { value: true });
// interface User {
//   name: string;
//   age: number;
//   country: string;
// }
// function upperCaseKeys(users: User[]) {
//   const data: User[] = [
//     { name: "Ali", age: 25, country: "Uzbekistan" },
//     { name: "Vali", age: 22, country: "Turkey" },
//     { name: "Gani", age: 30, country: "USA" },
//     { name: "Hasan", age: 28, country: "Germany" },
//     { name: "Olim", age: 35, country: "Japan" },
//   ];
//   for (const index in data) {
//     const user = data[index] as any;
//     for (const key in user) {
//       const upperKey = key.toUpperCase();
//       if (key !== upperKey) {
//         user[upperKey] = user[key];
//         delete user[key];
//       }
//     }
//   }
//   console.log(data);
// }
// upperCaseKeys([])
// 2-masala
// function fizzBuzz(numbers: number[]){
// let fizzbuzz: number[] = []
// let fizz: number[] = []
// let buzz: number[] = []
// for (const element of numbers) {
//   if (element % 3 === 0) {
//     fizz.push(element)
//   }
//   if (element % 5 === 0) {
//     buzz.push(element)
//   }
//   if (element % 15 === 0) {
//     fizzbuzz.push(element)
//   }
// }
// return {
//   fizz,
//   buzz,
//   fizzbuzz
// }
// }
// console.log(fizzBuzz([1, 2, 3, 4,5 ,6 ,7 ,9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20]));
// 3-masala
// function getPermutations(str: string): string[] {
//   if (str.length <= 1) {
//     return [str]
//   }
//   const permutations: string[] = [];
//   for (let i = 0; i < str.length; i++) {
//     const char = str[i];
//     const remainingChars = str.slice(0, i) + str.slice(i + 1);
//     for (const permutation of getPermutations(remainingChars)) {
//       permutations.push(char + permutation);
//     }
//   }
//   return permutations;
// }
// console.log(getPermutations("abc"));
// 4-masala 
// function jsonDiff(obj1: any, obj2: any): object {
//   const diff: any = {};
//   for (const key in obj2) {
//     if (obj1[key] !== obj2[key]) {
//       diff[key] = obj2[key];
//     }
//   }
//   return diff;
// }
// const oldData = { name: "Ali", age: 25, city: "Toshkent" };
// const newData = { name: "Ali", age: 26, country: "Uzbekistan" };
// console.log(jsonDiff(oldData, newData));
// 5-masala 
// function sortIPs(ips: string[]): string[] {
//   return ips.sort((a, b) => {
//     const aParts = a.split('.').map(Number);
//     const bParts = b.split('.').map(Number);
//     for (let i = 0; i < 4; i++) {
//       const aVal = aParts[i] ?? 0;
//       const bVal = bParts[i] ?? 0;
//       if (aVal !== bVal) {
//         return aVal - bVal;
//       }
//     }
//     return 0;
//   });
// }
// console.log(sortIPs(["192.168.1.1", "10.0.0.1", "172.16.0.1", "192.168.0.1"]));
// 6-masala 
// function compressString(str: string): string {
//   let result = "";
//   const chars = str.split('');
//   chars.forEach((char, i) => {
//     if (char === chars[i + 1]) {
//     } else {
//       result += char;
//     }
//   });
//   return result;
// }
// console.log(compressString("aasdfjjjssb"));
// 7-masala 
const myBoard = [
    [5, 3, 0, 0, 7, 0, 0, 0, 0],
    [6, 0, 0, 1, 9, 5, 0, 0, 0],
    [0, 9, 8, 0, 0, 0, 0, 6, 0],
    [8, 0, 0, 0, 6, 0, 0, 0, 3],
    [4, 0, 0, 8, 0, 3, 0, 0, 1],
    [7, 0, 0, 0, 2, 0, 0, 0, 6],
    [0, 6, 0, 0, 0, 0, 2, 8, 0],
    [0, 0, 0, 4, 1, 9, 0, 0, 5],
    [0, 0, 0, 0, 8, 0, 0, 7, 9]
];
function isValidSudoku(board) {
    for (let i = 0; i < 9; i++) {
        const row = new Set();
        const col = new Set();
        const box = new Set();
        for (let j = 0; j < 9; j++) {
            const rowVal = board[i][j];
            if (rowVal !== 0) {
                if (row.has(rowVal))
                    return false;
                row.add(rowVal);
            }
            const colVal = board[j][i];
            if (colVal !== 0) {
                if (col.has(colVal))
                    return false;
                col.add(colVal);
            }
            const r = 3 * Math.floor(i / 3) + Math.floor(j / 3);
            const c = 3 * (i % 3) + (j % 3);
            const boxVal = board[r][c];
            if (boxVal !== 0) {
                if (box.has(boxVal))
                    return false;
                box.add(boxVal);
            }
        }
    }
    return true;
}
console.log(isValidSudoku(myBoard));
// 8-masala 
// function groupAnagrams(words: string[]): string[][] {
//   const map: { [key: string]: string[] } = {};
//   for (const word of words) {
//     const sorted = word.split('').sort().join('');
//     if (!map[sorted]) map[sorted] = [];
//     map[sorted].push(word);
//   }
//   return Object.values(map);
// }
// console.log(groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"]));
///qoshimcha
// function arr(numbers: number[]): number {
//     let result = 0;
//     for (const num of numbers) {
//       result += num
//     }
//     return result;
// }
// console.log(arr([13, 12, 13]));
// function arr(numbers: number[]): number {
//     let result = 0;
//     for (let i = 0; i < numbers.length; i++) {
//         if(numbers[i] != undefined) {
//           result += numbers[i] ?? 0
//         } else {
//           result += 0
//         }
//     }
//     return result;
// }
// console.log(arr([13, 12, 13]));
//# sourceMappingURL=main.js.map