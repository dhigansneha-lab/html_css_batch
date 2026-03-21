// console.log("hello"); //printl


// let a = 1
// console.log("a", a);

// console.log(typeof a);

// let b = "true"
// console.log(typeof true);

// 
// let a = 10
// a++ // a existing value , a update
// ++a // a update , a existing value
//a-- // a existing value , a update
// --a // a update , a existing value

// 
// 

// 

// 

 
//loops (for), logical operators
// 2 conditiond  and , or , not

// and - && , or -||

// console.log(true && 10);
// console.log(0 && 1);

// console.log(10 || "");

// console.log(((10 && 5)|| ("" || true))&&(1 && 0));


// controle statements

// if-else , switch case , ternary operator

// if(1 && ""){
//     console.log("truthy value");
// }

// else{
//     console.log("falsy value");
// }


// let age = Number(prompt("enter your age...."))


// if(age>=30){
//     alert("go to office")
// }
// else if (age<=18){
//   alert("go to school")
// }
// else{
//     alert("go to school")
// }

//switch case - jab hume ek se jyada conditions ko check krna hota h to hum switch case ka use krte h. isme hum ek expression ke value ke basis pe different cases ko execute krte h. switch case me hum break statement ka use krte h taki ek case ke execute hone ke baad switch case se bahar aa jaye. agar break statement nhi hoga to switch case ke sare cases execute ho jayenge.
//1 2 3 4 5

// let rate = Number(prompt("enter your feedback"))
// switch (rate){
//     case 1:alert("need improvement")
//     break;
//     case 2:alert("average")
//     break;
//     case 3:alert("good")
//     break;
//     case 4:alert("very good")
//     break;
//     case 5:alert("excellent")
//     break;
//     default: alert("invalid rating")
// }


// ternery operator - jab hume ek condition ke basis pe do values me se ek value ko choose karna hota h to hum ternary operator ka use krte h. isme hum condition ? value1 : value2 likhte h. agar condition true hoti h to value1 return hoti h aur agar condition false hoti h to value2 return hoti h.


// let age = Number(prompt("enter your age...."))
// let name = prompt("enter your name....")
// switch (true){
//     case age>=30 && name == "sneha": alert("go to office")
//     break;
//     case age>=18: alert("go to school")
//     break;
//     default: alert("go to college")
// }

// ternery operater - jab hume ek condition ke basis pe do values me se ek value ko choose karna hota h to hum ternary operator ka use krte h. isme hum condition ? value1 : value2 likhte h. agar condition true hoti h to value1 return hoti h aur agar condition false hoti h to value2 return hoti h.

// let age = 20

// age == 20 ? console.log("age is 20") 
// : console.log("age is not 20")

// let role =(prompt("enter your role"));
// switch(role){
//     case "admin": alert("full access")
//         break;
//     case "editor": alert("edit access")
//         break;
//     case "viewer": alert("view access")
//         break;
//     default: alert("no access")






// dry- do not repeat yourself
// optimization

// for loop

// for(let i=1; i<=5; i++){
//     console.log("hello ");

// }

// for(let i=1; i<=10; i++){
//     if(i%3==0)
//     console.log(i);
// }

// for(let i=1;i<=50; i++){
//     console.log(i);
// }

// for(let i=1; i<=100; i++){
//     if(i%3==0){
//         console.log(i);
//     }
// }

// for(let i=3; i<=100; i=i+3){
//     console.log(i);
// }

// let number = Number(prompt("enter a number"))
// let isPrime = true;
// for(let i = 2; i<number; i++){
//     if(number%i==0){
//         isPrime = false;
// }
//   }

//   if(isPrime){
//     console.log(`number ${number} is prime`);
//   }
//     else{
//         console.log("number is not prime");
//     }


// for(let i=1; i<=5; i++){
//   for(let j=1; j<=5; j++){
//     process.stdout.write(String(i))
// }
  
// console.log();
// }

// for(let i=1; i<=3; i++){
//   for(let j=1; j<=3; j++){
//     process.stdout.write(String(i))
//   }

//   console.log();
// }

// let num = 1;

// for (let i = 1; i <= 3; i++) {
//   let row = "";
//   for (let j = 1; j <= 3; j++) {
//     row += num;
//     num++;
//   }
//   console.log(row);
// }

  
// 
// let sum = 0;

// for (let i = 1; i <= 20; i++) {
//   sum = sum + i;
// }

// console.log("sum = ", sum);


// for (let i = 1; i <= 5; i++) {
//   console.log(5 * i);
// }

// let number = Number(prompt("enter a number"))
// let sumofFactors= 1;

// for (let i = 2; i < num ; i++) {
//   if (num % i == 0) {
//     sumofFactors += i
//   }
// }

// if (sumofFactors == num) {
//   console.log( "  Perfect Number");
// }
//  else {
//   console.log( "  NOT a Perfect Number");
// }

// 


// for(let i=1; i<=3; i++){
//     for(let j=1; j<=3; j++){
//         process.stdout.write(String(j))
//     }
//     console.log();
// }
    

// 
// }


//   


// for(let i=1; i<=3; i++)
//     for(let j=1; j<=3; j++){
//       process.stdout.write(String(j))
// }
// console.log();
// }

//functions es5 , es6 (es?? ecma script )
//function declaration,function expression, parameters , arguments , 
//building blocks

// function fn(){
//     console.log("hello")
// }
// fn()

// consolelog("---")
// fn() //es5


//ecma is scripting - predefined js



// let fn2=()=>{
//     console.log("hello");
// }  //es6 / fat arraow fn



// function greeting(name){ //perameter
//     console.log(`hello ${name}`); //templetes
// }

// greeting("sneha") //argument
// greeting("mahi")

// return

// function fn(a){
//     if(a==10){
//         return //fn break
//     }

//     console.log(a);
// }
// fn(17)

// function fn2(){
//     return 10
// }
//  let a=fn2()
//  console.log(a);
//  console.log(fn2());

// arrays - data structure


// // 

// let a=10
// let b=20
// let c = 30

// let d =[10, 20, 30 ,40]
// console.log(d[2]);

// console.log(d.length);

// for(let i=0; i<d.length; i++){
//     console.log(d[i])
// }

// //push,pop,slice , splice,unshift , shift, map , filter , reduce ...
// d.push(50 , 60 , 70)
// console.log(d); // they add new item . ye orginal arr ko change kr deta h

// d.pop()
// console.log(d); // they remove last object . ye bhi change kr deta h

//  let subarr=d.slice(1,5)
// console.log(d ,subarr); // isme hum kahi se bhi kahi tak print kra sakte h . ye original arr ko chane nhi krte

// d.splice(4,2 ,"removed elements")
// console.log(d)

// shift , unshift


// let filteredArr= arr.filter((el)=>el%2==0)
// console.log(filteredArr);
// let newArr= arr.map((el)=> {return el*3})
// console.log(newArr,arr);

// map- array ke hr element ke upar iterate krega
// 2 array ke hr element ko mutate krega
//3. mutated values hongi unko new array me dalker return krega



//reduce - [1,2,3,4,5] jab pura arry single value me summerize ho jye pits called reduce


//  let sum= arr.reduce((acc,cv)=>{
// return acc+cv
// },20)
// console.log(sum);

// let arr = [6,3,8,0,10,2,1]
// arr.forEach((el)=>{el += 2})

// console.log(arr);

// let arrayy=[1,true,"hello",function() {}, [1,2,3]]
// console.log(arrayy [4]);
// console.log(arrayy[3])
//  
//  let arrayy=[1,2,3,4]
//  arrayy.forEach(element =>{
//     console.log(element+2);
//  });

// arrayy[2]=10
// console.log(arrayy[2]);

 //curd => create , read , update , delete

 // arrayy + loop
//  let array=[1,2,3,4]

//  let sum = 0
//     for(let i=0; i<array.length; i++){
//         sum += array[i]
//     }
//     console.log(sum);

//[1,2,3,4 ] =[4,3,2,1]
// let arrayy=[1,2,3,4]
// let left = 0
// let right = arrayy.length-1

// while(right>left){
//     let temp = arrayy[left]
//     arrayy[left]=arrayy[right]
//     arrayy[right]=temp
//     left++
//     right--
// }
// console.log(arrayy);




// let user1={
//   name: "sneha",
//   place:"delhi"
// }

// console.log(user1.name,user1.place);

// console.log(user1["name"] ,user1["place"]);

// objects do not use (for,while, do while)

// user1.name="ajay"
// console.log(user1.name);

// delete user1.name
// console.log(user1);

// user1.age=24
// console.log(user1);



// let obj={
//   a:1,
//   b:2,
//   c:3
// }

// // }
// for(const key in obj){
//     console.log( obj[key]);
// }

// let arr =[1,2,3,4]

// for(const element of arr){
//   console.log(element);
// }


// for(const key in arr){
//   console.log(arr[key]);  

// }


//pass by value , pass by reference

// let a = 10
// let b = a
// a++
// console.log(a,b);

// let arr =[1,2,3]
// let arr2 = arr
// arr2[0]=10
// console.log(arr,arr2);



// object.cloning


// spread operator( imp h )
// let obj={
//   name:"sneha",
// }

// let obj2= structuredClone(obj) // ye bhi cloning krta h but isme function ko clone nhi krta h

// obj2.name="ajay"
// console.log(obj,obj2);

// let obj2={
//   ...obj
 // ye obj ke sare key value ko copy krke obj2 me daal dega

// obj2.name="ajay"
// console.log(obj,obj2);

// JSON.parse(JSON.stringify(obj)) // ye bhi cloning krta h but isme function ko clone nhi krta h

//



// let obj2={}

// for(const key in obj){
//   obj2[key]=obj[key]
// }

// obj2.name="harsh"
// console.log(obj,obj2);


//
//oops is a programming paradigm
// javascript is a prototype based language this is not fully depend on oops
//oops->prortotype, darived object
//constructor fn , classes , principle of oops , prototype

//blueprint- copy hoti h

// console.log([1,2,3].__proto__); // ye array ke prototype ko show krta h

// let a=1
// console.log(a)

// let b = new Number(10)
// console.log(b);

// 
//this refer krta h current object ko

// function user(name, age,pro){
// this.myName = name
// this.myAge = age
// this.myPro = pro

// }
// }
// let user1 = new user("sneha",24,"developer")
// console.log(user1);

// let user2 = new user("ajay",30,"tester")
// console.log(user2);
// let user3 = new user("rahul",28,"manager")
// console.log(user3);
// let user4 = new user("anil",35,"designer")
// console.log(user4);

// let strl = new String("hello")
// console.log(strl);


// constructor fn - blueprint of object
//dry  = do not repeat yourself

// function Person(name,age,pro){
//     this.myName = name
//     this.myAge = age
//     this.myPro = pro
// }

// let obj1 = new Person("sneha",24,"developer")
// console.log(obj1);
// let obj2 = new Person("ajay",30,"tester")
// console.log(obj2);
// let obj3 = new Person("rahul",28,"manager")
// console.log(obj3);
// let obj4 = new Person("anil",35,"designer")
// console.log(obj4);

//prototype (har constructor fn ke sath ek object attach hota h jisko prototype kehte h. usme hum aise properties aur methods add kr sakte h jo constructor fn se banne wale sare objects ke pass ho )


// let arr = [1,2,3,4]
// console.log(arr.__proto__);
//dunder proto - ye array ke prototype ko show krta h

// Person.prototype.printmyname = function(){
//     console.log(this.myName);
// }

// let obj1=new Person("sneha",24,"developer  ")

// console.log(obj1);

//constructor prototype

//principle of oops - abstraction, encapsulation, inheritance, polymorphism

// class Animal{
//       constructor(bread,eating_habits, life_span){
//             this.myBread = bread
//             this.myeatinghabits = eating_habits
//             this.mylifespan = life_span
// }
// }

// class Dog extends Animal{       //inheritance - jab hum ek class ke properties aur methods ko dusri class me use krte h to usse inheritance kehte h. isse code reusability hoti h
//       constructor(bread,eating_habits, life_span,sound){
//             super(bread,eating_habits, life_span)
//             this.mysound = sound
//       }
// }
//super keyword - jab hum child class me parent class ke constructor ko call krna chahte h to hum super keyword ka use krte h. isse parent class ke properties child class me aa jati h
// let dog1= new Dog("labrador","non-veg",10,"bark")
// console.log(dog1);

//encapsulation - jab hum data aur functions ko ek unit me band kar dete h to usse encapsulation kehte h. isse data hiding hoti h. isme hum private aur public members bana sakte h. private members ko hum # se declare karte h. private members ko hum class ke bahar access nhi kr sakte h. public members ko hum class ke bahar access kr sakte h.

//abstraction - jab hum complex system ko simple banate h to usse abstraction kehte h. isme hum sirf essential features ko show krte h aur non-essential features ko hide krte h. isse code ko samajhna aur maintain karna easy ho jata h.

// class Person{
//       #country="india"
//       constructor(name,age,country){
//             this.myName = name
//             this.myAge = age
//             this.#country = country
//       }

//       readCountry=()=>{
//             return this.#country
//       }
// }
//  let person1 = new Person("sneha",24,"india")
//  let a= person1.readCountry()
//       console.log(a);

// class bank{
//       #interestRate = 5
//       constructor(dep_amount){
//             this.myDepAmount = dep_amount
//       }
//       finalAmount=()=>{
//             return this.myDepAmount+  this.myDepAmount*(this.#interestRate/100)
//       }

// }

// let firstDeposit = new bank(10000)
// let amt= firstDeposit.finalAmount()
// console.log(amt);

//polymorphism - jab hum same function name ko different ways me use krte h to usse polymorphism kehte h. isme hum function overloading aur function overriding kar sakte h. function overloading - jab hum same function name ko different parameters ke sath define karte h to usse function overloading kehte h. javascript me function overloading nhi hoti h. function overriding - jab hum child class me parent class ke function ko same name ke sath define karte h to usse function overriding kehte h. isme child class ka function parent class ke function ko override kar deta h.

// class Animals{
//       constructor(){

//       }

//       feedTime(){
//             console.log("animals")
//       }
// }

// class Dogs extends Animals{
//       constructor(){
//             super()
//       }

//       feedTime(){
//             console.log("dogs");
// }
// }

// let dog1 = new Dogs()
// dog1.feedTime() // ye dogs ka feed time print krega kyuki child class me parent class ke function ko override kr diya h

// DOM - document object model

//html collectuon of objects that can be manipulated by js
//node list - array like object but it is not an array. isme hum index ke through access kr sakte h but array ke methods nhi use kr sakte h. html collection me live collection hoti h yani agar hum html collection me koi change karte h to wo change html collection me bhi reflect hota h.
//bubbling and capturing - event propagation ke do phases h bubbling aur capturing. bubbling me event sabse pehle target element par trigger hota h aur phir parent element par trigger hota h aur aise hi root element tak jata h. capturing me event sabse pehle root element par trigger hota h aur phir child element par trigger hota h aur aise hi target element tak jata h. by default event bubbling hota h lekin hum event capturing bhi kar sakte h by passing third parameter as true in addEventListener method.
//event delegation - jab hum parent element par event listener add karte h aur child element par event trigger hota h to usse event delegation kehte h. isse hum dynamically added elements par bhi event listener add kar sakte h. isme hum event.target ke through target element ko access kar sakte h.

// console.log(document); // ye pura document ko show krta h

 //js syanchronous nature h ye iska default bhi h ye basically ek time pe ek hi kaam krta h agar ek kaam chal rha h to dusra kaam uske khatam hone ka wait krta h. ye GEC ME EXCICUTE HOTA H
    // isliye isko convert kiya jata h
    //  asynchronous me taki ek time pe multiple kaam ho sake.
    // but its time taking. ye API me exsicute hotah.
    
    //settimeout , setinterval, 

   //  console.log("hello world");

   //  //sync code - ek time pe ek hi kaam hota h
   //  //loops-sync 
   //  //function call - sync/async

   //  setTimeout(()=>{
   //    console.log("async code");
   //  })
   //  console.log("hello world 2");
   //  console.log("hello world 3");


   //  callbackhell : jab hum ek function ke andar dusra function call karte h aur uske andar dusra function call karte h to usse callback hell kehte h. isme code ka structure aise hota h ki code ko samajhna aur maintain karna difficult ho jata h. isse avoid karne ke liye hum promises aur async-await ka use karte h.

// function fn1(cb){
//    console.log("function 1");
//    cb()

// }
// function fn2(cb){
//    console.log("function 2");
//    cb()
// }  
// function fn3(){
//    console.log("function 3");
//    cb()
// }

// function fn4(){
//    console.log("function 4");
// }
// fn1(
//    ()=>{
//       fn2(()=>{
//          fn3(fn4)
//       })
//    }
// )

// function fn (a){
//    a()
// }
// fn(()=>{
//    console.log("hello");
// })

//interdependency- 2nd fn 1st fn
//3rd fn- 2nd
//4th fn- 3rd

// function fn1(a){
//    a()
//    console.log("first fn")
// }
// function fn2(a){
//    a()
//    console.log("second fn")
// }
// function fn3(a){
//    a()
//    console.log("third fn")
// }
// function fn4(a){
//    a()
//    console.log("fourth fn")
   
// }
// function fn5(){
   
// }

// fn1(

//    ()=>{
//       fn2(
//          ()=>{
//             fn3(
//                ()=>{
//                   fn4(
//                      fn5
//                   )
//                }
//             )
//          }
//       )
//    }
// )
// promises in javascript
  
//   let promise=new Promise((res,rej) =>{
//    res("promise is rejected")
//   }
// )

// promise
// .then((data)=>{
//    console.log(data);
// }
// )

// .catch((e)=>{
//    console.log(e);
// }

// )
   
//fetch.async await : ka kam h api ko call krna

//api; application programming interface

// fetch( 'https://randomuser.me/api/',)//promise-pending, fulfill,reject
// .then((data)=>{
//    // console.log(data);
   
//    return data.json()
//     })
// .then((data)=>{
//    console.log(data.results[0]);


//  })

// .catch((e)=>{
//    console.log(e);

//   })


//classes syntatical

// 

//
// 
// //classes,prototype,constructor interconnect hoti h

//
// asyn operations/ async js


 //
    // console.log("start");

    //sync code

    //loop - sync

    //function call - sync/async
    // setTimeout(()=>{
    //     console.log("hello");
    // })
    // console.log("end");

    //callbackhell

   //  function fn(){
   //    let a=10
   //    return function (){
   //       console.log(a);
   //    }
   //  }
    

   // console.log(a)
   // let a = 10

   //interpreter , compiler , garbage collecter.

   // v8 engine architecture
//interpreter ; ignision

//complier; tarbofan
//garbage collecter
//jit complied ; java script is jit complied language

//polyfill - jab browser kisi new feature ko support nhi krta h to us feature ko use krne ke liye hum polyfill ka use krte h. ye basically ek code hota h jo us feature ko implement krta h taki hum us feature ko use kar sake.
// type of polyfill ; map , filter

// function myMap(cb){
//       let newArr = []
//       for(let i=0; i<this.length; i++){
//         newArr.push(cb(this[i]))
//       }
//       return newArr

// }

// Array.prototype.myMap = myMap

// let arr = [1,2,3,4]  
// let arr1= arr.mymap((el)=>{
//       return el*2
// }
// )
// console.log(arr1);

// // 
// function myFilter(cb){
//       let newArr = []
//       for(let i=0; i<this.length; i++){
//         if(cb(this[i])){
//             newArr.push(this[i])
//         }
//       }
//       return newArr
// }

// array.prototype.myFilter = myFilter


// let arr = [1,2,3,4,5,6]  
// let arr1= arr.myFilter((el)=>{
//       return el%2==0
// })
// console.log(arr);

