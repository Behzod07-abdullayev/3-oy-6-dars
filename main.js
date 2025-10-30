// 1-masala
// bir yilda 365 gun va bir oyda 30 gun bolgan holat uchun hisoblangan

// Array.prototype.TimeTosecond = function () {
//   let [years, months, days, hours, minutes, seconds] = this;
//   let result = ((((years * 12 + months) * 30 + days) * 24 + hours) * 60 + minutes) * 60 + seconds;
//   return result;
// };
// let arr = [0, 1, 1, 2, 5, 3];
// console.log(arr.TimeTosecond());

// 1-masala (oop)

// class timeToSeconds {
//     static toSecond ( years, months, days, hours, minutes, seconds ) {
//         return ((((years * 12 + months) * 30 + days) * 24 + hours) * 60 + minutes) * 60 + seconds;
//     }
// }
// console.log(timeToSeconds.toSecond(1, 3, 5, 3, 1, 2));

// 2-masala

// String.prototype.reversing = function () {
// let result = ""
// for (let i = this.length - 1; i >= 0; i--) {
// result += this[i]
// }
// return result
// }
// let str = "what is your name"
// console.log(str.reversing());

// 2-masala (oop)

// class reverse {
//     static myReverse (str) {
//         let result = ""
//         for (let i = str.length - 1; i >= 0; i--) {
// result += str[i]
//         }
//         return result
//     }
// }
// console.log(reverse.myReverse("what is your name"));

// 3-masala

// function num(arr) {
//   this.arr = arr;
// }

// num.prototype.reverseWithNums = function () {
//   let result = [];
//   for (let i = this.arr.length - 1; i >= 0; i--) {
//     let reversedNums = Number(String(this.arr[i]).split("").reverse().join(""));
//     result.push(reversedNums);
//   }
//   return result;
// };
// let arr1 = new num([12, 23, 12, 51, 72, 65, 36, 24]);
// console.log(arr1.reverseWithNums());

// 4-masala

// function mySlice (str) {
//     this.str = str
// }
// mySlice.prototype.mySlicing = function (a, b) {
// let result = ""
// for (let i = a; i < b; i++) {
// result += this.str[i]
// }
// return result
// }
// const obj = new mySlice ("life is good but if you know how to live it")
// console.log(obj.mySlicing(3, 9));

// 5-masala

// Array.prototype.myConcat = function (...arrays) {
// let result = []
// for (let i = 0; i < this.length; i++) {
// result.push(this[i])
// }
// for (let arr of arrays) {
// for (let i = 0; i < arr.length; i++) {
// result.push(arr[i])
// }
// }
// return result
// }
// let arr1 = [1, 2, 3, 4, 5]
// let arr2 = [6, 7, 8, 9, 10]
// console.log(arr1.myConcat(arr2));

// 6-masala

// Object.prototype.myKeys = function () {
// return Object.keys(this)
// }
// let obj = {
//     name : "Behzod",
//     surname : "abdullayev",
//     age : 18,
//     job : "IT"
// }
// console.log(obj.myKeys());

// 7 - masala

// Object.prototype.mymethod = function(action, key, value) {
//   if (action === "add") {
//     if (key !== undefined && value !== undefined) {
//       this[key] = value;
//     }
//     return this;
//   } else if (action === "delete") {
//     if (key !== undefined) {
//       delete this[key];
//     }
//     return this;
//   } else {
//     return this;
//   }
// };
// let obj = {
//   name: "behzod",
//   surname: "abdullayev",
//   age: 18,
//   profession: "IT",
//   job: "not yet",
//   intersts: "IT, phsics, math, astronomy, history, sport",
//   university: "not yet"
// };
// console.log(obj.mymethod("add", "city", "xorazm"));
// console.log(obj.mymethod("delete", "job",));

// 8-masala

// String.prototype.mySplit = function (a) {
// let result = []
// let res1 = ""
// for (let i = 0; i < this.length; i++) {
// if (this[i] != a) {
//   res1 += this[i]
// } else {
//   result.push(res1)
//   res1 = ""
// }
// }
// if (res1 != "") {
//   result.push(res1)
// }
// return result
// }
// let str = "what is going on with you"
// console.log(str.mySplit(" "));

// 8-masala (oop)

// class spliting {
//   static mySplit(str, a) {
//     let result = [];
//     let res1 = "";
//     for (let i = 0; i < str.length; i++) {
//       if (str[i] != a) {
//         res1 += str[i];
//       } else {
//         result.push(res1);
//         res1 = "";
//       }
//     }
//     if (res1 != "") {
//       result.push(res1);
//     }
//     return result;
//   }
// }
// console.log(spliting.mySplit("tell me about your hometown", " "));

// 9-masala

// Array.prototype.mySort = function () {
//   let result1 = [...this];
//   let result2 = [...this]
//   for (let i = 0; i < result1.length; i++) {
//     for (let m = 0; m < result1.length - 1; m++) {
//       if (result1[m + 1] < result1[m]) {
//         let temp = result1[m];
//         result1[m] = result1[m + 1];
//         result1[m + 1] = temp;
//       }
//     }
//   }
//     for (let i = 0; i < result2.length; i++) {
//     for (let m = 0; m < result2.length - 1; m++) {
//       if (result2[m + 1] > result2[m]) {
//         let temp = result2[m];
//         result2[m] = result2[m + 1];
//         result2[m + 1] = temp;
//       }
//     }
//   }
// return {
//   result1,
//   result2
// }
// };
// let arr = [13, 112, 54, 12, 1, 8, 77];
// console.log(arr.mySort());

// 9-masala (oop)

// class Sorting {
//   static kichikdan(arr) {
//     let res1 = [...arr];
//     for (let i = 0; i < res1.length; i++) {
//       for (let m = 0; m < res1.length - 1; m++) {
//         if (res1[m] > res1[m + 1]) {
//           let temp = res1[m];
//           res1[m] = res1[m + 1];
//           res1[m + 1] = temp;
//         }
//       }
//     }
//     return res1;
//   }
//   static kattadan(arr) {
//     let res2 = [...arr];
//     for (let j = 0; j < res2.length; j++) {
//       for (let k = 0; k < res2.length - 1; k++) {
//         if (res2[k] < res2[k + 1]) {
//           let temp = res2[k];
//           res2[k] = res2[k + 1];
//           res2[k + 1] = temp;
//         }
//       }
//     }
//     return res2;
//   }
// }
// console.log(Sorting.kichikdan([13, 4, 5, 6, 3, 42, 1]));
// console.log(Sorting.kattadan([13, 4, 5, 6, 3, 42, 1]));

// 10-masala

// Object.prototype.avgOFITSalaries = function () {
// let res1 = Object.values(this)
// let avg = 0
// for (let i = 0; i < res1.length; i++) {
// avg += res1[i]
// }
// return "o'rtacha oylik maosh : " + ( avg / res1.length).toFixed(1) + " $"
// }
// let obj = {
// programing : 1236,
// smm : 743,
// graphicsdesign : 1127,
// cyberSecuriy : 1129,
// dataAnlistics : 903,
// AI : 1443
// }
// console.log(obj.avgOFITSalaries());

// 10-masala (oop)

// class avgIT {
//   static avgOfITSalaries(obj) {
//     let res1 = Object.values(obj);
//     let avg = 0;
//     for (let i = 0; i < res1.length; i++) {
//       avg += res1[i];
//     }
//     return "o'rtacha oylik maosh : " + (avg / res1.length).toFixed(1) + " $";
//   }
// }
// console.log(
//   avgIT.avgOfITSalaries({
//     programing: 1236,
//     smm: 743,
//     graphicsdesign: 1127,
//     cyberSecuriy: 1129,
//     dataAnlistics: 903,
//     AI: 1443,
//   })
// );

// 1-masala (leetcode)
// https://leetcode.com/problems/move-zeroes/

// function moveZeroes(nums) {
//   let j = 0;
//   for (let i = 0; i < nums.length; i++) {
//     if (nums[i] !== 0) {
//       [nums[j], nums[i]] = [nums[i], nums[j]];
//       j++;
//     }
//   }
//   return nums
// }
// console.log(moveZeroes([1, 6, 0, 2, 0, 12]));

// 2-masala (leetcoe)
// https://leetcode.com/problems/contains-duplicate-ii/

// function containsNearbyDuplicate(nums, k) {
//   const seen = {};
//   for (let i = 0; i < nums.length; i++) {
//     let res1 = nums[i];
//     if (seen[res1] !== undefined && i - seen[res1] <= k) {
//       return true;
//     }
//     seen[res1] = i;
//   }
//   return false;
// }
// console.log(containsNearbyDuplicate([3, 2, 3, 1], 3));

// 3-masala
// https://leetcode.com/problems/valid-anagram/

// function isAnagram(s, t) {
//   if (s.length !== t.length) {
//     return false;
//   }
//   let count = {};
//   for (let i = 0; i < s.length; i++) {
//     let res1 = s[i];
//     count[res1] = (count[res1] || 0) + 1;
//   }
//   for (let i = 0; i < t.length; i++) {
//     let res1 = t[i];
//     if (!count[res1]) {
//       return false;
//     }
//     count[res1]--;
//   }
//   return true;
// }
// console.log(isAnagram("anagram", "nagaram"));

// 4-masala (leetcode)
// https://leetcode.com/problems/range-sum-query-immutable/

// let NumArray = function(nums) {
//   this.nums = nums;
// };
// NumArray.prototype.sumRange = function(left, right) {
//   let sum = 0;
//   for (let i = left; i <= right; i++) {
//     sum += this.nums[i];
//   }
//   return sum;
// };
// const obj = new NumArray([-2, 0, 3, -5, 2, -1]);
// console.log(obj.sumRange(0, 2));

// 5-masala (leetcode)
// https://leetcode.com/problems/summary-ranges/

// function summaryRanges(nums) {
//   let result = [];
//   let i = 0;
//   let n = nums.length;
//   while (i < n) {
//     let start = nums[i];
//     let j = i;
//     while (j + 1 < n && nums[j + 1] === nums[j] + 1) {
//       j++;
//     }
//     let end = nums[j];
//     if (start === end) {
//       result.push(start.toString());
//     } else {
//       result.push(start + "->" + end);
//     }
//     i = j + 1;
//   }
//   return result;
// }
// console.log(summaryRanges([0,1,2,4,5,7]));
