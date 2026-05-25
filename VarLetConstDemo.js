var fname="Suraj"
var fname="Rana" //var variable can be redeclared and updated, but caanot be done with let
console.log(fname);

let lname="Selenium"
//let lname="WebDriver" //let allows to update but cannot redeclare
lname = "Webdriver2"
console.log(lname);

const toolname="Grid"
//const toolname="Grid2" //u cannot redeclare
//toolname = "Grid3" //u cannot update as well
console.log(toolname);

for(var i=0;i<5;i++)
{
    console.log(i);
    
}

console.log("Outside value is",i);

for(let j=0;j<5;j++)
{
    console.log(j);
    
}

//console.log("Outside value is",j); //let doesn't allow u to access the variable outside the code it has a block scope, var has a global scope

/*for(const k=0;k<5;k++)
{
    console.log(k);
    
}*/

//console.log("Outside value is k",k); //It will print 0 , but in other iteration it's trying to update k to 1, but as it a const variable, it cannot happpen

var a
let b
const d=10 //u have to assign a const variable, can't just declare

console.log(a); //undefined
console.log(b); //undefined
console.log(d); //10

/////////////////////
var greeting="Hello JS"

if(true)
{
    var greeting="Hello Java"
    console.log(greeting);
}

console.log("Outside if condition var",greeting); //Hello Java is the output as var can be redclared as updated

//////////////////////
/////////////////////
let greeting2="Hello JS"

if(true)
{
    let greeting2="Hello Java"  //As it has a block scope, inside a block it allows to redeclare
    console.log(greeting2);
}

console.log("Outside if condition let",greeting2); //But here due to block scope u won't get output as Hello Java

/////////////////////
const greeting3="Hello JS"

if(true)
{
    const greeting3="Hello Java"  //As it has a block scope, inside a block it allows to redeclare and reassign
    console.log(greeting3);
}

console.log("Outside if condition const",greeting3);