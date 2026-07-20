//  const accountid=99900;
//  let accountemail= "mahima@example.com";
//  var accountpass= "12345";
//  let accountname="mahima";
//  accountcity="delhi";
//  let accountstate;
// console.table([accountid, accountemail, accountpass, accountname,accountcity,accountstate]);


// data type
// let name= "mahima"; //string
// let age= 20; //number
// let isStudent= true; //boolean
// let hobbies= ["reading", "swimming"]; //array
// let address= { 
//     street: "123 Main St",
//     city: "Delhi",
//     state: "Delhi"
// };//object
// number=>2 to power 53--range
// bigint
// string
// boolean true/false
// null => STANDALONE VALUE type object h
// undefined=> variable is declared but not assigned any value 
// SYMBOL => unique and immutable value

//  data conversion
// let score = "100";  
// console.log(typeof score); // Output: string
// let valueinscore = Number(score);
// console.log(typeof valueinscore); // Output: number
// "100"=>100
// "100abc"=>NaN not a number
// true=>1
// false=>0
// null=>0
// undefined=>NaN
// let isloggedin = 1;
// let booleanValue = Boolean(isloggedin);
// console.log(booleanValue); // Output: boolean
// 1=>true; 0=>false
// ""=>false    
// "mahima"=>true

// **********************operation*************
// console.log(10+20); //30
// console.log(10-20); //-10
// console.log(10*20); //200
// console.log(10/20); //0.5
// console.log(10%20); //10
// console.log(10**20); //100000000000000000000
// let str1= "mahima";
// let str2= "gupta";
// console.log(str1+str2);
// console.log("10"+20); //1020
// console.log(10+"20"); //1020
// console.log(10+20+"30"); //3030 phele number add hoga fir string add hoga
// console.log("10"+20+30); //102030 sab string add hoga

// ***********comparison************
// console.log(10==10); //true
// console.log(10==20); //false
// console.log(10!=20); //true
// console.log(10>20); //false
// console.log(10<20); //true  
// // undefined ko zero se compare krenge toh false hi dega
// // camparison operator and equality operator yeh dono alg alg cheeze hai
// // === value ko chexk krta or uske type ko b check krta hai
// console.log(10==="10"); //false 

// ****************primitive data type=>*********************** 
// number,
// string, 
// boolean, 
// null,
// undefined, 
// symbol
// bigint

// ****************************non primitive********************

// non primitive data type or refrence type=>
// let myobj={
// name:"mahima",
// age:20 }  object
// console.log(typeof myobj); //object

// const heros=["shaktiman","jerry","tom"]; array
// console.log(typeof heros); //object

//  const myfunction = function(){} ==function
//  console.log(typeof myfunction) function

 

// js is dynamically typed language=> variable type runtime m decide hota hai
// ap symbol m agr same value ko 2 bar declare krenge toh dono alag alag honge

// *********stack and heap memory************
// stack memory=> primitive data type store hota hai copy milta hai
// heap memory=> non primitive data type store hota hai reference milta hai
// let myname="mahima";
// let anothername=myname;
// anothername="gupta";
// console.log(myname);
// console.log(anothername);

// let userone={
//     email:"mahima436367@gmail.com",
//     name:"mahima",
//     age:20
// }
// let usertwo=userone;
// userone.name="gupta";
// console.log(userone);
// console.log(usertwo); // yaha original value b change hogyi

// **************string*************
// const name="mahima";
// const repocount= 100;
// // console.log(name + repocount +"gupta"); not recommended because it is outdated
// console.log(`hello my name is ${name} and my repo count is ${repocount}`); //recommended
// const newgame= new String('FOOTBALL');
// console.log(newgame);
// console .log(newgame.charAt(6));

// const newname= "    mahima      ";
// // console.log(newname.trim());
//  const sen="my name is mahima";
// // console.log (sen.replace('learning' ,'practicing'));
// // console.log(sen.includes('gupta'));
// console.log(sen.split(' '));
// ***************number and maths in js************
// const num1= 100;
// console.log(num1);
// const num2= new Number(200);
// console.log(num2); 
// console.log(num2.toFixed(2)); //200.00
// const num3= 100.56789;
// console.log(num3.toPrecision(5)); //100.6   
// const num4= 100000000000;
// console.log(num4.toLocaleString('en-IN')); //1,00,00,00,000

// *********************MATHS*******************
// console.log(Math);
// console.log(Math.abs(-4)); //4
// console.log(Math.round(4.6)); //5
// console.log(Math.floor(4.9)); //4
// console.log(Math.ceil(4.1)); //5
// console.log(Math.min(4,6,8,2)); //2
// console.log(Math.max(4,6,8,2)); //8

// console.log((Math.random()*10)+1);

// const min=10;
// const max=15;
// console.log(Math.floor(Math.random()*(max-min+1)+min));

// ******************date)(object) and time***************
//  let mydate= new Date();
// console.log(mydate.toDateString()); Tue Jul 07 2026
// console.log(mydate.getFullYear());2026
// console.log(mydate.toISOString()); 2026-07-07T10:18:17.012Z
// console.log(mydate.toJSON()); 2026-07-07T10:18:17.012Z
// console.log(mydate.toLocaleDateString()); 7/7/2026

// let mycreatedate= new Date('2026-01-07');
// // console.log(mycreatedate.toDateString()); //Tue Jul 07 2026
// let mytime= Date.now();
// console.log(mytime);
// // console.log(mycreatedate.getTime()); //1673040000000
// console.log(Math.floor(mytime/1000)); //1700000000

// let date=new Date();
// // // console.log(date.getDate()); //7
// // // console.log(date.getDay()); //2
// // // console.log(date.getMonth()+1); //7
// // // console.log(date.getFullYear()); //2026

// console.log(date.toLocaleString(`default`,
//     {weekday:`long`,
//     hour:`2-digit`,
// })); //Tuesday

// ********************array******************
// const myarr=[1,2,3,4,5,6,7,8,9,10];  1 way to declare array
// const myarr= new Array(1,2,3,4,5,6,7,8,9,10); //2 way to declare array
// console.log(myarr.length); //10
// console.log(myarr[0]); //1
// console.log(myarr[9]); //10
// myarr.push(11); //add element at last
// console.log(myarr);
// myarr.pop(); //remove last element
// console.log(myarr);

// myarr.unshift(55); //add element at first
// myarr.shift(); //remove first element
// console.log(myarr.includes(5)); //true  
// console.log(myarr.indexOf(45)); //-1
// console.log(typeof myarr); //object
// // const newarr= myarr.join(); join method convert array into string
// console.log(typeof newarr); //string


// *****************slice and splice****************

// slice=> ye original array ko change nhi krta hai
// splice=> ye original array ko change krta hai
//  const myarr1=myarr.slice(2,5); //2 se 5 tak ka element lega but 5th index ka element nhi lega
//  console.log(myarr1); //3,4,5
// // console.log(myarr); //1,2,3,4,5,6,7,8,9,10   
// const myarr2= myarr.splice(2,5); //2 se 5 tak ka element lega but 5th index ka element lega
//   console.log(myarr2); //3,4,5,6,7
//  console.log(myarr); //1,2,8,9,10

// const myarr1=["hello","my","name"];
// const myarr2=["how","are"];
// const newarr=myarr1.concat(myarr2); //concat method combine 2 array and make new array
// const newarr3=[...myarr1,...myarr2]; //spread operator combine 2 array and make new arr
// console.log(newarr3);
// concat method is used to merge two or more arrays. It does not change the existing arrays, but instead returns a new array.
//  The spread operator (...) allows an iterable such as an array to be expanded in places where zero or more arguments (for function calls) or elements (for array literals) are expected. In this case, it is used to combine the two arrays into a new one.

// const myarr1=[1,2,3,4,5,[6,7,8,[9,10]]];
// const arr2=myarr1.flat(Infinity); //flat method is used to flatten the array upto 2 level
// console.log(arr2); //1,2,3,4,5,6,7,8,9,10   
//  console.log(Array.isArray("mahima")); //false
//  console.log(Array.from("mahima")); //['m','a','h','i','m','a']  convert string into array  
// let name="mahima";
// let name2="gupta";
// let name3="the best";
// console.log(Array.of(name,name2,name3)); // convert different variable into array

// ************************objects**************
// singlenton object
// object literals
// Object.create // constructor method hai yh
// const mysym= Symbol();
// const jsuser={
//     name : "mahima",
//     age : 22,
//     location : "agra",
//     "full name" : "gupta", // isko access krne k liye [] yeh wala method kaam aayega na ki dot wala
//     email : "mahima43@gmail.com",
//     isloggedin : "false",
//      [mysym] : "hitesh"
//  } // object
// // // console.log(jsuser.age);
// // // console.log(jsuser["full name"]);
// // // console.log(typeof[mysym]);

// // // console.log(typeof mysym);

// // jsuser.name="rajnni";
// // Object.freeze(jsuser); //this is used to freez the data so no changes can be apply
// // console.log(jsuser);
// jsuser.greeting= function(){
//     console.log(`hello,how are you? ${this.name}`);
// }
// console.log(jsuser.greeting());

// const tinderuser= new Object();
// tinderuser.id="123"
// tinderuser.name="sam";
// tinderuser.isLoggedIn= false;
// // const tinderuser={}; //2nd way to declare an object
// const regularuser={
//     email : "mahima@gmail.com",
//     fullname:"mahima gupta",
//     comapny: "xyz"
// }
// // // console.log(regularuser.fullname.usersname.firstname);

// // const obj=Object.assign({},regularuser,tinderuser)
// // console.log(obj);
// // const obj2={...tinderuser,...regularuser}; // spread method
// // console.log(obj2);

// const user =[ //this how you can create array of object
//     {
//         name:"mahima",
//         last:"gupta"
//     },
//       {
//         name:"rajni",
//         last:"gupta"
//     },
//       {
//         name:"rohini",
//         last:"gupta"
//     }
// ]
// console.log(user[0].name); // this how you can print object from array
// console.log(Object .keys(tinderuser)); // this how you can print all key from object
// console.log(Object .values(tinderuser));
// console.log(Object .entries(tinderuser)); // array me result aata saari enteries k
// console.log (tinderuser.hasOwnProperty('city')); // this is how you can check the property exist or not
//  **************************destructuring****************
// const course={
//     courdename:"js",
//     prize:999,
//     courseteacher:"hitesh"
// }
// const{prize:ins} = course; //this how you can change the key name to anopther
// console.log(ins);

//******************calculating multiple number*******************/
//   function calculatevalue(...num1){ // this is rest operator also known as spread operator
//     return num1;
//   }
// console.log(calculatevalue(100,25,2300))
// const user={
//     username:"mahima",
//     prize:199
// }
// const users={
//     username:"mahim",
//     prize:1990
// }
// function handle(manyobj){
//      console.log(`username is ${manyobj.username} and prize is ${manyobj.prize}`)
// }
// // handle(user);
// const myarr=[122,255,369,896];
// function handle(arr){
//     console.log(arr[0]) // getting value of array and object by using function
// }

// handle(myarr);

// *************************global and local******************************
// Jo variable function ke bahar declare ho — woh sabke liye accessible hai
// Jo variable function ke andar declare ho — woh sirf usi function mein accessible hai
//  function one(){
//     const username="mahima"
//     function two(){
//         console.log(username);
//         const website="yt"
//     }
//     two()
//  }
//  one();
// if(true){
//     const username="mahima"
//     if(username==="mahima"){
//         const website="you";
//         console.log(username+website)
//     }
//     // console.log(website); error because outside the scope
// }
// //  console.log(username) error because it is outside the scope

// +++++++++++++++++++++++inserting++++++++++++++++++
// console.log(addone(3));
//   function addone(value){ idhr humne phle hi funtion ko access krlia hai error isliyr ji aara kyuki js run hote hi daare function ko save kr leti hai
//  const v=value+7
// return v;
//   }
// console.log(add(2));
// const add= function addone(value){   idhr isliye error aaya hai kyuki function humne variable m store kr rkha h or varible runtime line by line execute hote hai
// const hi= value+1  
// return hi;
// }

// *****************arrow function*********************
//   const user={
// users: "mahima",
// prize:88,
// welcome: function(){
//     console.log(`${this.users},welcome to website`);
//     console.log(this)
// }

//   }

// user.welcome()
// user.users="sam";
// user.welcome();
// console.log(this); // empty object kyuki global k andr koi context nahi hai

// function chai(){
//     let username="mahima";
//     console.log(this);
// }
// chai();

// const chaii= ()=>{
//     let username="lavi";
//     console.log(this);
// }
// chaii();

// *********************how to check array and object**************
// const fish={};
// if(Object.keys(fish).length===0){   check object
//     console.log("the obj is empty");
// };

// **********now check array***********
// const myarr=[];
// if(myarr.length===0){
//     console.log("the array is empty");
// };
// *********nullish coalescing operator(??): null undefined
// val1=null ?? 10;
// val1= undefined ?? 20; if the first value is null and undefined it will return a second digit
// val1=4 ?? 10 it will give the 1st value
// val1 = 3 ?? null
// console.log(val1);
// ***************************terniary operator *************
// condition ? true :false
// const ice = 250;
// ice>200?console.log("lelo") : console.log("aukat se bhr");
//  *******************switch********************
// switch (key) {
//     case value:
        
//         break;

//     default:
//         break;
// }
//  *************loops/ iteration************
//  for loop 
// for (let i = 1; i<=10; i++) {
//     const element =(`the outer loop value:${i}`);
//     console.log(element);
//      for(let j=1; j<=10;j++){
//         console.log(`${i} * ${j}= ${i*j}`);
//      }
// }

// const myarr=["jaya","rekha","neha","rohan"];
// for (let i = 0; i< myarr.length; i++) {
//    const element = myarr[i];
//    console.log(element);
   
// }

// break and continue
// for (let index = 0; index <= 20; index++) {
//    if(index==5){
//       console.log(`detected 5`);
//       continue;
//    }
//   console.log(`value of i is${index }`)
   
// }
 
// ************************while and do while******************
// let i=1;
// while (i<=10) {
//    console.log(`outer circle ${i}`)
 
//    let j =1;
//    while (j<=10) {
//       console.log(`${i}*${j}=${i*j}`)
//       j++;
      
//    }
//    i++;
   
// }

// let score=1;
// do {
//    console.log(score)
//    score++;
// } while (score<=10);

// ***************for of***********************
//   const myarr=[1,2,3,4,5,6,8,9,7];
//   for(const num of myarr){
//     console.log(`each number is ${num}`);
//   }
//   const s="my name is neha";
//   for(const st of s){
//     console.log(`string is ${st}`)
//   }

// ********************maps**************
 
// const pam= new Map();
// pam.set('IN',"India")
// pam.set('USA',"United States Of America")  for of loop se hum object iterate ni krwa skte hai
// for(const [key,value] of pam){
//     console.log(key, ':-' , value);
// }
// ****************for in*************
// const myobj={
//     game : 'vicecity',
//     game2 :'jj',
//     game3: 'ff'
// }                        

// for(const key in myobj){
//     console.log(`${key} = ${myobj[key]}`);
// }

// in → keys
// of → values
// forEach → method, no break koi value return ni krta
// for → full control
// *******************filter map and reduce******* agr { yh laga dia toh tb kuch return hoga jb tk return keyword k use ni krte}
// const myarr=[1,2,3,4,5,6,7,8,9,11,12,23,45,56,78,89];
// console.log(myarr.filter((num)=> {return num>5;})); filter is same as foreach 



// const books = [
//   { bookName: "1984", genre: "Dystopian", published: 1949 },
//   { bookName: "To Kill a Mockingbird", genre: "Fiction", published: 1960 },
//   { bookName: "The Great Gatsby", genre: "Fiction", published: 1925 },
//   { bookName: "Pride and Prejudice", genre: "Romance", published: 1813 },
//   { bookName: "The Catcher in the Rye", genre: "Fiction", published: 1951 },
//   { bookName: "The Hobbit", genre: "Fantasy", published: 1937 },
//   { bookName: "Fahrenheit 451", genre: "Dystopian", published: 1953 },
//   { bookName: "Brave New World", genre: "Dystopian", published: 1932 },
//   { bookName: "The Lord of the Rings", genre: "Fantasy", published: 1954 },
//   { bookName: "Animal Farm", genre: "Political Satire", published: 1945 },
//   { bookName: "The Da Vinci Code", genre: "Mystery", published: 2003 },
//   { bookName: "Harry Potter and the Sorcerer's Stone", genre: "Fantasy", published: 1997 },
//   { bookName: "The Alchemist", genre: "Adventure", published: 1988 },
//   { bookName: "Moby Dick", genre: "Adventure", published: 1851 },
//   { bookName: "War and Peace", genre: "Historical Fiction", published: 1869 },
//   { bookName: "Crime and Punishment", genre: "Psychological Fiction", published: 1866 },
//   { bookName: "The Shining", genre: "Horror", published: 1977 },
//   { bookName: "Gone Girl", genre: "Thriller", published: 2012 },
//   { bookName: "The Hunger Games", genre: "Science Fiction", published: 2008 },
//   { bookName: "Dune", genre: "Science Fiction", published: 1965 }
// ];
//  const detail = books.filter( (bk)=> bk.published >1965 && 1988)
// console.log(detail)

// const mynumber = [1,2,3,4,5,6,7,8,9,100];
// const newnum= mynumber.map( (num)=> num +10 ) 
// .map( (num)=> num/5)
// .filter((num) => num>8);
// console.log(newnum)

// *****************reduce*****************
// const mynum=[1,2,3]
// const mytotal=mynum.reduce( function (acc, curval){
//     console.log(`the acc ${acc} And curval ${curval}`)
//     return acc + curval
// }, 0  )
// console.log(mytotal)
const cart = [
    {price:7894},
    {price:7888},
    {price:4561},
    {price:2364}

]
const pay = cart.reduce( (acc,item)=> acc+item.price,0)
console.log(pay)