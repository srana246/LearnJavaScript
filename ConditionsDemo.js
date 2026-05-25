if(19>20)
{
    console.log("I am inside if block");    
}
else
{
    console.log("I am inside else bllock");
    
}

let browser = "Chrome"

if(browser.includes("Chrome"))
{
    console.log("Chrome started");
    
}
else if(browser.includes("Firefox"))
{
    console.log("Firefox started");
    
}
else if(browser.includes("Edge"))
{
    console.log("Edge started");
}
else{
    "Inside else"
}

//////////////////////////

let day=new Date().getDay()
console.log(day);

switch(day)
{
    case 0:
        console.log("Sunday");
        break;

    case 1:
        console.log("Monday");
        break;
    
    case 2:
        console.log("Tuesday");
        break;    
    
    default:
        console.log("In default");
        break;
}