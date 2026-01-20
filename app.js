// //foydalanuvchidan ma'lumot olish

// prompt('Ismingizni kiriting:')// string-harfli yozuv
// confirm("Ro'yxatdan o'tishni xoxlaysizmi?")//boolean-xa yoki yoq

// //foydalanuvchiga ma'lumot berish

// alert("oxshadi malades") //foydalanuvchi uchun
// console.log("this is console message") //developerlar uchun
// console.error("this is error message")
// console.warn("this is warning message")
// console.table({user:"user name", age: 20})

// //ozgaruvchilar
// let userAge = 15 //qiymatini ozgartirsa boladigan ozgaruvchilar uchun
// console.log(userAge);
// userAge=16
// console.log(userAge);

// const userBirthyear = 2011 //ozgarmas qiymatlarni saqlash uchun
// userBirthyear=2012
// console.log(userBirthyear);

const username  = prompt("ismingizni kiriting")
const userAge = prompt("yoshingizni kiriting")

alert(username + ", siz" + `${2026 - userAge}` + "-yilda tug'ilgansiz");