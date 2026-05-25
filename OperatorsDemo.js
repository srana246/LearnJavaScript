console.log(10/2);
console.log(10/2.5);
console.log(10/0);
console.log(10/0.0);
console.log("Suraj"/0);
console.log(10/null);
console.log(10/undefined);

let result = 10+100+"Suraj"  //Refer Coercion property-> First it identifies 10 and 100 as number and adds it, then it finds '+' and recognizes the further part as string and concatenates both
console.log(result);

let result2 ="Suraj"+10+100 //Here it starts with String and it finds + , then it automatically recognizes the further part as string
console.log(result2);

let result3 = "10"+5
console.log(result3); 

let result4 = "10"-5 //Here it find a - sign , hence it automatically converts string to number and performs subtraction
console.log(result4);

console.log(10/true);   //true is considered as 1
console.log(10/false); //false is considered as 0

console.log("5"*5);
console.log("Suraj"*5);  //It gets * , but text cannot be multiplied by number

let num1 = "50"
console.log(typeof num1);

let num2 = 50
console.log(typeof num2);

if (num1 == num2){          // == operator does the type coversion first before equality operator
    console.log("Matched");
    
}
else{
    console.log("Not Matched");
    
}

if (num1 === num2){             // === operator does not do the type coversion first before equality operator
    console.log("Matched");
    
}
else{
    console.log("Not Matched");
    
}

console.log(10>5);  
console.log(10<5);
console.log(10>=10);
console.log(10>5 && 10<5);
console.log(10>5 || 10<5);
console.log(!true);     

let str1 = "This is JS"
let str2 = "JS"
let str3 = "This is js"

if (str1.includes(str2)){
    console.log("Pass");
} 
else{
    console.log("Fail");    
}

if (str1==str3){
    console.log("Pass");
} 
else{
    console.log("Fail");    
}

if (str1.toUpperCase==str3.toUpperCase){
    console.log("Pass");
} 
else{
    console.log("Fail");    
}

















