// var f = prompt("Enter temp. in °F:");
// console.log((f - 32) * 5 / 9 + " °C");

// var a = 0
// while(a>5){
//     console.log("loop");
//     a++
// }

// var a = 5
// while(a>0){
//     console.log("loop");
//     a--
// }

// for (var a = 0 ; a <= 100 ; a++ ){
//     console.log(a)
// }

// 
// for ( var a =1; a <= 10; a++){
//     if ( a % 2 == 0){
//         console.log(a)
//     }

// }

// var a = prompt("enter any number ");
// if(a % 2 == 0){
//     console.log(a)
// }


// var a = prompt("enter any number ");
// for ( var a = 1 ; a == a;a++ ){
// if(a % 2 == 0){
//     console.log(a);
//  }
// }

// var a = prompt("enter any number ");
// for ( var a = 1 ; a == a;a++ ){
// if(a % 2 != 0){
//     console.log(a);
//  }
// }

// var a = prompt("enter any number ");
// for ( var a = 1 ; a <= 10 ;a++ ){
// console.log(a*10);
// }

// var num = Number(prompt("enter the number"))
// for (var a = 1 ; a <= num ; a++){
//     if(a%3 == 0){
//         console.log("coding")
//     }else if(a%5 == 0){
//         console.log("sheriyans")
//     }else{
//         console.log(a)
//     }
// }

// do{
//     var user = prompt("enter you name")
// }while(user != "admin")

// var arr = [1020,30,40,50,60,70,80,90,100,10,102,5,67,5645,453,34,344,57,8787,989,556,454,879,765,4,5678,90,876,6789,98765,45678,98765,456789,98765,5678]
// console.log(arr[arr.length-3])

// var arr = [11,22,33,44]

// arr.push("final")

// arr.push("start")

// arr.pop()

// arr.unshift(1)

// arr.shift(1)

// console.log(arr.length)

// console.log(arr)

// var arr = [10,20,30]

// for (var a = 0; a < arr.length ; a++){
//     console.log(arr[a])
// }

//  var arr = [10,20,30,-40,-50,-6,34,56,-45,-5,43,-345,-60 ,5 ,32,2]

//   for (var a = 0; a < arr.length ; a++){
//      if (arr[a] > 0){
//       console.log(arr[a])
//      }
//   }

// var arr = [10,20,30,40,50,60]

//  arr.forEach(function(a) {
//      console.log(a)
//  })

// var arr = [10, 20, 30, 40, 50, 60];

// arr.forEach(function(a, index) {
//   if (index % 2 === 0) {
//     console.log(index,a)
//   }
// })

// var arr = [89,13,67,29,18,10]

// var sum = 0

// arr.forEach(function(elem){
//    if( sum += elem){
//     console.log(sum)
//    }
// })

// var obj = {
//     model : "iphone 17 pro",
//     price : 100000,
//     isGood : true
// }
// console.log(obj)

// var obj = {
//     model : "iphone 17 pro",
//     price : 100000,
//     isGood : true
// }
// console.log(obj.model)

// var obj = {
//     model : "iphone 17 pro",
//     price : 100000,
//     isGood : true
// }
// obj.price = 90
// console.log(obj)

// var obj = {
//     model : "iphone 17 pro",
//     price : 100000,
//     isGood : true,
//     models : [15 , 16, 17]
// }
// console.log(obj)

// var obj = {
//     model : "iphone 17 pro",
//     price : 100000,
//     isGood : true,
//     models : [15 , 16, 17],
    
// }
// console.log(obj)

// var obj = {
//     user : "somesh",
//     age : 19,
//     city : "bhopal",
//     isSingle : true,
//     skills : ["Python", "HTML" , "CSS","JS"],
//     college :{
//         name : "LNCT",
//         place : "Bhopal"
//     }
// }
//  console.log(obj.skills[1],obj.college.name)

//  var student = [
//      {
//          userName : "keshav",
//          maths : 90,
//          english : 80,
//          computer : 70,
//      },
//      {
//          userName : "harsh",
//          maths : 60,    
//          english : 70,
//          computer : 40,
//      },
//      {
//          userName : "somesh",
//          maths : 70,
//          english : 40,
//          computer : 100,
//      },
//  ]
//  student.forEach(function(elem) {
//      console.log(elem.userName,(elem.maths+ elem.english + elem.computer)/3)
//     })

// var avg = 0
// student.forEach(function(elem){
//     avg += elem.maths
// })
// console.log(avg/3)

// var check = true

// student.forEach(function(elem){
//     if(elem.maths == 100){
//         console.log(elem.userName , "got 100 marks in maths")
//         check = false
//     }
//     if(elem.english == 100){
//         console.log(elem.userName , "got 100 marks in english")
//         check = false
//     }
//     if(elem.computer == 100){
//         console.log(elem.userName , "got 100 marks in computer")
//         check = false
//     }
// })
// if(check){
//     console.log("no one got 100 marks");
// }

// var iec = document.querySelector('#inc')
// var dec = document.querySelector('dec')

// var num = 0

// var num = Math.random()*10
// console.log(num)

// var newnum = Math.floor()
// console.log(newnum)

// var user = "somesh"
// var age = 19

// console.log(`hello , my name is ${user}`)

// var box = document.querySelector("#box")
// var btn  = document.querySelector("button")

// btn.addEventListener("click",function(){
//     var c1  = Math.floor(Math.random()*225)
//     var c2  = Math.floor(Math.random()*225)
//     var c3  = Math.floor(Math.random()*225)

//     box.style.backgroundColor=`rgb(${c1},${c2},${c3})`
// })

// var teams = [
//   {
//     teamName: 'CSK',
//     fullName: 'Chennai Super Kings',
//     primary: 'yellow',
//     secondary: 'blue',
//     trophies: 5
//   },
//   {
//     teamName: 'RCB',
//     fullName: 'Royal Challengers Bengaluru',
//     primary: 'red',
//     secondary: 'gold',
//     trophies: 1
//   },
//   {
//     teamName: 'MI',
//     fullName: 'Mumbai Indians',
//     primary: 'blue',
//     secondary: 'gold',
//     trophies: 5
//   },
//   {
//     teamName: 'LSG',
//     fullName: 'lucknow super giants',
//     primary: 'navyblue',
//     secondary: 'gold',
//     trophies: 5
//   },
//   {
//     teamName: 'DC',
//     fullName: 'Delhi Capitals',
//     primary: 'darkblue',
//     secondary: 'white',
//     trophies: 5
//   },
//   {
//     teamName: 'SRH',
//     fullName: 'Sunrisers Hyderabad',
//     primary: 'orange',
//     secondary: 'red',
//     trophies: 5
//   },
//   {
//     teamName: 'KKR',
//     fullName: 'Kolkata knight riders',
//     primary: 'purple',
//     secondary: 'gold',
//     trophies: 5
//   },
//   {
//     teamName: 'GT',
//     fullName: 'Gujrat Titans',
//     primary: 'royalblue',
//     secondary: 'white',
//     trophies: 5
//   },
//   {
//     teamName: 'PBKS',
//     fullName: 'Punjab Kings',
//     primary: 'red',
//     secondary: 'white',
//     trophies: 5
//   },
//   {
//     teamName: 'RR',
//     fullName: 'Rajasthan Royals',
//     primary: 'pink',
//     secondary: 'blue',
//     trophies: 5
//   },
// ];

// var h1 = document.querySelector("h1");
// var h2 = document.querySelector("h2");
// var btn = document.querySelector("button");

// btn.addEventListener("click", function() {
//   var team = teams[Math.floor(Math.random() * teams.length)];

//   h1.innerHTML = team.teamName;
//   h1.style.backgroundColor = team.primary;
//   h1.style.color = team.secondary;
//   h2.innerHTML = team.fullName;
// });


// var box = document.querySelector("#box")
// var btn  = document.querySelector("button")
// var h1  = document.querySelector('h1')

// btn.addEventListener("click",function(){
//     var c1  = Math.floor(Math.random()*7)
//     if(c1 > 0){
//         box.innerHTML = c1
//     }
// })


