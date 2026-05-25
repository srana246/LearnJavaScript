function sayHello()
{
    console.log("Hello JS")
    
}

console.log(sayHello())  //undefined as it is without any argument

function showName(fname,lname)
{
    return fname+lname
}

console.log(showName('Suraj','Rana'))

console.log(typeof showName) //function object

let myfunc = function f1() //We can assign function to variable. This is called function expression
{
    console.log("I am in f1");
    return 30
}

let result = myfunc()
console.log(result);
console.log(typeof myfunc) //function object

let myfuncnew = function(num1, num2) //Anonymous function expression
{
    console.log("I am in f2");
    return num1+num2
    
}

console.log(myfuncnew(10,12))

// add function into object

let myobj = {
    "Name":"Suraj",
    f3:function()
    {
        console.log("I am inside object");
        
    }
}

myobj.f3();

//add function to array

let arr = [12,"Suraj",f1 =function()
    {
        console.log("I am inside array");
        
    }
]


let y = arr[2]  // or arr[2]()
y()

//Arrow function
let z= () =>    //Instead of let z = function f3()
{
    console.log("Hello JS again");
    
}
z()

//Arrow function with parameters
let z2= (x,y) =>    //Instead of let z = function f3()
{
    console.log("Hello JS again");
    return x+y
    
}
console.log(z2(15,30));

// We can eliminate curly braces {} when only one line of code is there in function
let myAddress=() =>console.log("Mumbai");
    
myAddress()

//WE can also pass parameters as below, use backtick
let myAddressNew=(house,street) => console.log(`${house} ${street} Mumbai`);
myAddressNew("Shanti Bhavan","Achole")

