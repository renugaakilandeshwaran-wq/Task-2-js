1.
console.log("10" + 5);
console.log(typeof ("10" + 5));

// ans:105, type is String
//

// 2.
console.log(10 + true);
console.log(typeof (10 + true));
// ans: 11, type is number

3.
console.log(false + null)
console.log(typeof (false + null));
// ans:0, type is number

// 4.
console.log("Hello" + undefined);
console.log(typeof ("Hello" + undefined));

// ans:Helloundefined,type is string

// 5.
console.log([1, 2] + 5);
console.log(typeof ([1, 2] + 5));
// ans:1,25,type is string


// Create examples for:

//    6. String + Number
console.log("100" + 150);
console.log(typeof ("100" + 150));
// ans:type is string 

//7. Boolean + Number

console.log(false + 50);
console.log(typeof (false + 50));
// type is number
// (or)
console.log(true + 50);
// type is number


// 8. Array + String
console.log([1, 2, 3] + "50");
console.log(typeof ([1, 2, 3] + "50"));

// type is string 

// 9. Object + Number
let Student = { name: "Reena" };
let number = 30;
console.log(Student + 30);
console.log(typeof (Student + 30));
// ans: type is string

//10. Null + Number
let n = null; let m = 50;
console.log(null + 50);
console.log(typeof (null + 50));
//ans: type is number

// Convert the following into Number:
//11. "500"
// ans:
console.log("500")
console.log(typeof (Number("500")));
// ans:number 
//
// 12. true
console.log(true)
console.log(typeof (Number(true)));
// ans:number

// 13.false
console.log(false)
console.log(typeof (Number(false)));
// ans:number

//14. null
console.log(typeof (Number(null)));
// ans:number

// 15."abc"
console.log(typeof (Number("abc")));
// ans:number

// 16.[100]
console.log(typeof Number([100]));
// ans:number

// Check whether below values are true or false using Boolean().
//17. ""
console.log(Boolean(""));
// ans:fasle

// 18."javascript"
console.log(Boolean("javascript"));
// ans:true

// 19.0
console.log(Boolean(0));
// ans:false

//20. 1
console.log(Boolean(1));
// ans:true

//21. null
console.log(Boolean(null));
// ans:false

//22. undefined
console.log(Boolean(undefined));
// ans:false

//23. []
console.log(Boolean([]));
// ans:true

//24. { }
console.log(Boolean({}));
// ans:true


//25. Take one variable:
// let mark = 45
// Condition:

// Above 35 → Pass
// Below 35 → Fail
// Use if else.
// ans:
let mark = prompt("Enter your Mark")
// let mark = 45;
if (mark >= 35) {
    alert("pass");

} else if (mark <= 35) {
    alert("fail");
}


// 26.   Task 6 – Voting Eligibility
// Create a variable:
// let age = 20
// Conditions:
// 18 and above → Eligible
// Otherwise → Not Eligible

let age = 20;
if (age >= 20) {
    console.log("Eligible")
} else {
    console.log("NotEligible")
};


//27. Task 7 – Greatest Number
// Find greatest among 3 numbers using if else if.
//     Example:
let a = 50
let b = 80
let c = 30
if (a > b && a > c) {
    console.log("A is Greatest");
} else if (b > a && c > a) {
    console.log("B is Greatest");
} else {
    console.log("C is Greatest");
};
// ans: C is Greatest number


//28. Task 8 – Traffic Light System
// Using switch statement:
// red → stop
// yellow → ready
// green → go

let TrafficRules = "green"
switch (TrafficRules) {
    case "red": console.log("Stop");
        break;
    case "yellow": console.log("Ready");
        break;
    case "green": console.log("go");
        break;
    default: console.log("HappyJourny");
        break;
};



// 29.Task 9 – Login System
// Create variables:
// 
// Conditions:
// Both correct → Login Success
// Otherwise → Invalid Login
// // Use nested if.

let username = prompt("Enter username")
let password = prompt("Enter userpassword")

if (username === "admin") {

    if (password === "1234") {
        alert("Login Success");
    }
    else {
        alert("Invalid Login");
    }
} else {
    alert("Invalid Login")
};




//  30.   Task 10 – Session Finder
// Take hour value:
// let hour = 14
// Conditions:
// 1–12 → Morning
// 13–15 → Afternoon
// 16–19 → Evening
// 20–24 → Night
// Use else if.
let hour = prompt("Enter Your current time")
if (hour >= 1 && hour <= 12) {
    alert("GoodMorning");
} else if (hour >= 13 && hour <= 15) {
    alert("GoodAfternoon");
} else if (hour >= 16 && hour <= 19) {
    alert("GoodEvening");
} else if (hour >= 20 && hour <= 24) {
    alert("GoodNight");
} else {
    alert("Enter the correct time and give")
}


//31. Bonus Challenge 🔥
// Predict outputs without running:

console.log(true + true);
// ans:2
console.log(typeof (true + true));
// ans:type is number 

console.log("5" - 2);
// ans:3

console.log(typeof ("5" - 2));
// ans:number

console.log("5" + 2);
// ans: 52(+with string means concatenation)
console.log(typeof ("5" + 2));
// ans:type is string

console.log(null + 1);
// ans:1
// (null converts to 0(0+1=1))

console.log(typeof (null + 1));
// ans:type is number 

console.log(undefined + 1);
// ans: undefined becomes NaN(not a number)

console.log(typeof (undefined + 1));
// ans:number

console.log(Boolean(" "));
// ans:true
// true(spaces inside String still counts as value )

console.log(typeof (Boolean(" ")));
// ans:type is boolean

console.log(Number(true));
// ans:1
console.log(typeof (Number(true)));
// ans:number

