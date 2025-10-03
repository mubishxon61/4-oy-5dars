// 1. Massivdan faqat musbat sonlarni qaytaruvchi funksiya yozing.
let arr1 = [-3, 5, -1, 8, 0, -6];
let positive = arr1.filter(num => num > 0);
console.log(positive);

// 2. Foydalanuvchilar ichidan 18 yoshdan kattalarni qaytaruvchi funksiya yozing.
let users = [{name:"Ali", age:17},{name:"Vali", age:20},{name:"Hasan", age:25}];
let adults = users.filter(u => u.age > 18);
console.log(adults);

// 3. Massivdan juft sonlarni ajratib oling.
let arr2 = [1,2,3,4,5,6];
let evens = arr2.filter(num => num % 2 === 0);
console.log(evens);

// 4. Massivdagi bo‘sh stringlarni olib tashlang.
let arr3 = ["salom","","dunyo",""];
let filtered = arr3.filter(str => str !== "");
console.log(filtered);

// 5. Narxi 100 dan katta mahsulotlarni qaytaring.
let products2 = [
    {name:"Olma",price:50},
    {name:"Anor",price:120},
    {name:"Banan",price:200}
];
let expensiveProducts = products2.filter(p => p.price > 100);
console.log(expensiveProducts);

// Har bir sonni kvadratga ko‘paytiring.
let numbers = [1,2,3,4];
let squares2 = numbers.map(n => n * n);
console.log(squares2);

// Harflarni katta shaklga o‘tkazing.
let nameList = ["ali","vali","hasan"];
let upperCaseNames = nameList.map(n => n.toUpperCase());
console.log(upperCaseNames);

// Foydalanuvchilardan faqat ismlarni qaytaring.
let usersList = [{name:"Ali",age:20},{name:"Vali",age:25}];
let namesOnly = usersList.map(u => u.name);
console.log(namesOnly); 

// Har bir sonni 2 ga ko‘paytiring
let nums2 = [3,6,9];
let doubled = nums2.map(n => n * 2);
console.log(doubled); // [6,12,18]

// Narxlarni "so‘m" qo‘shimchasi bilan
let prices = [100,250,400];
let som = prices.map(p => p + " so'm");
console.log(som); // ["100 so'm","250 so'm","400 so'm"]


// 1. Massivdagi barcha elementlarni konsolga chiqaring.
let arr4 = [1,2,3];
arr4.forEach(n => console.log(n));


// 2. Har bir ismga “Salom” qo‘shib chiqaring.
let names = ["Ali","Vali","Hasan"];
names.forEach(n => console.log(`Salom, ${n}`));


// 3. Massivdagi sonlar yig‘indisini hisoblang.
let arr5 = [1,2,3,4];
let sum = 0;
arr5.forEach(n => sum += n);
console.log(sum);

// 4. Har bir so‘zning uzunligini chiqaring.
let wordList = ["hi","salom","world"];
wordList.forEach(word => console.log(word.length));

// 5. Mahsulotlarning nomlarini chiqarib bering.
let products = [{name:"Olma"},{name:"Anor"}];
products.forEach(p => console.log(p.name));


// 1. Massivdagi sonlar yig‘indisini hisoblang.
let arr6 = [1,2,3,4];
let yigindi = arr6.reduce((acc, n) => acc + n, 0);
console.log(yigindi);

// 2. Massivdagi eng katta sonni toping.
let arr7 = [5,9,1,7];
let engKatta = arr7.reduce((max, n) => n > max ? n : max);
console.log(engKatta);

// 3. So‘zlarni bitta jumlaga qo‘shing.
let arr8 = ["Salom","dunyo"];
let jumla = arr8.reduce((a, b) => a + " " + b);
console.log(jumla);

// 4. Massivdagi sonlarning ko‘paytmasini hisoblang.
let arr9 = [2,3,4];
let kopaytma = arr9.reduce((acc, n) => acc * n, 1);
console.log(kopaytma);

// 5. Foydalanuvchilarning umumiy yoshini hisoblang.
let users3 = [{age:20},{age:25},{age:30}];
let umumiyYosh = users3.reduce((acc, u) => acc + u.age, 0);
console.log(umumiyYosh);


// 1. Massivdagi birinchi juft sonni toping.
console.log([1,3,5,6,7].find(n => n % 2 === 0));

// 2. Birinchi 18 yoshdan katta odamni toping.
console.log([{name:"Ali",age:16},{name:"Vali",age:19}].find(u => u.age > 18));

// 3. Birinchi manfiy sonni toping.
console.log([5,2,-3,7].find(n => n < 0));

// 4. “Vali” ismini toping.
console.log(["Ali","Vali","Hasan"].find(name => name === "Vali"));

// 5. Narxi 200 dan katta birinchi mahsulotni toping.
console.log([{name:"Olma",price:100},{name:"Anor",price:250}].find(p => p.price > 200));


// 1. Birinchi juft sonning indexini toping.
console.log([1,3,5,6,7].findIndex(n => n % 2 === 0)); 

// 2. 18 yoshdan katta odamning indexini toping.
console.log([{name:"Ali",age:16},{name:"Vali",age:19}].findIndex(u => u.age > 18));

// 3. Birinchi manfiy sonning indexini toping.
console.log([4,-2,6,-5].findIndex(n => n < 0));

// 4. “Hasan” ismining indexini toping.
console.log(["Ali","Vali","Hasan"].findIndex(name => name === "Hasan"));

// 5. Narxi 100 dan katta birinchi mahsulotning indexini toping.
console.log([{name:"Olma",price:50},{name:"Anor",price:120}].findIndex(p => p.price > 100));

// 1. Massivda juft son bormi?
console.log([1,3,5,7,8].some(n => n % 2 === 0));

// 2. O‘quvchilar orasida 18 yoshdan katta bormi?
console.log([{name:"Ali",age:16},{name:"Vali",age:20}].some(u => u.age > 18));

// 3. Massivda manfiy son bormi?
console.log([3,5,-2,7].some(n => n < 0));

// 4. So‘zlar orasida bo‘sh string bormi?
console.log(["salom","","dunyo"].some(s => s === ""));

// 5. Mahsulotlar ichida narxi 500 dan katta bormi?
console.log([{name:"Olma",price:100},{name:"Anor",price:120}].some(p => p.price > 500));

// Barcha sonlar musbatmi?
console.log([1,2,3,4].every(n => n > 0));

// Barcha foydalanuvchilar 18 yoshdan kattami?
console.log([{age:20},{age:25},{age:17}].every(u => u.age > 18));

// Barcha sonlar juftmi?
console.log([2,4,6,8].every(n => n % 2 === 0));

// Barcha so‘zlar bo‘sh emasmi?
console.log(["salom","hi","ok"].every(s => s !== ""));

// Barcha mahsulotlarning narxi 50 dan kattami?
console.log([{price:100},{price:150},{price:40}].every(p => p.price > 50));