for(let x=0;x<10;x++)
{
    console.log("value is",x);
    
}

//Below is also acceptable
let y=0
for(;y<10;)
{
    console.log("value is",y);
    y++
}

////////
let arr=[12,34,67,"Suraj",true]
for (let z=0; z<arr.length; z++)
{
    console.log(arr[z]);
    
}

arr.forEach(element =>{
    console.log("Using for each",element);
    console.log("Inside for each");

})
//////////////////////////
for (let myarrValues of arr)
{
    console.log("Using for of",myarrValues);
    
}

//////////////////////////
for (let myarrValues in arr)
{
    console.log("Using for in",myarrValues);
    
} // for in will return u index

//To access values using for in

for (let myarrValues in arr)
{
    console.log("Using for in",myarrValues);
    console.log("Using for in values",arr[myarrValues]);
} // for in will return u index

////////////////////////

let fname="Suraj Rana"
for(x of fname)
{
    console.log(x);
    
}

///////////////////

let myobj={
    "Name":"Suraj",
    "Marks":50,
    status:false
}

console.log(myobj);
for (let x in myobj)
{
    console.log(x);  //This will return the key
    
}

//TO access values
console.log(myobj);
for (let x in myobj)
{
    console.log(x); //This will return the key
    console.log(myobj[x]);  //This will return the value
    
}

///////////////////////////////

/*while(true)
{
    //console.log("Welcome to JS"); // This will be infinite
    
}*/

let sum=5
while(sum<15)
{
    console.log("Sum value",sum);
    /*if(sum==7)
    {
        continue  //This won't execute sum++ , control will go to while loop again and the output will be infinfte
    }*/
    if(sum==10)
    {
        break
    }
    sum++
}


//////////////////////////

for(let j=0;j<10;j++)
{
    if(j==4)
    {
        continue
    }
    console.log(j); //This will skip 4 ie one iteration
    
}

////////////////////////

let p=10
do{
    console.log("Value in do while",p);
    p++
} while(p<15)

