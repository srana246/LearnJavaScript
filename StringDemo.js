let fname = "  My name is Suraj Rana"
console.log(typeof fname);  //String as primitive

let lname = new String("Rana")
console.log(typeof lname) //string as object

console.log(fname.length);
console.log(fname[1]);

console.log(fname.includes("name"));

console.log(fname.includes("Name"));

console.log(fname.startsWith("My"));
console.log(fname.startsWith("my"));

console.log(fname.endsWith("Rana"));

console.log(fname.split(" ")); //Creates an array

let arr=fname.split(" ")
console.log(arr[3]);
console.log(arr[5]);

console.log(fname.toUpperCase());
console.log(fname.toLowerCase());

console.log(fname.trim());

console.log(fname.replace("Rana","SRana"));

let finalMessage = "Total price is 200 USD"

let value = finalMessage.split(" ")[3]
console.log(typeof value);

let price = parseInt(value) //convert string into number
console.log(typeof price);
console.log(price);

if (price==200) {
    console.log("Pass");    
}
else{
    console.log("Fail");    
}


let msg2 = 'Final \tamount is \'300\' \nUSD'  //When string is in single quotes and u need to display a substring which is in single quote then use escape \. Also \t means tab space and \n is new line
console.log(msg2);

let x=30
let newmsg = `Final Amount is '300'  
USD`                                    //By using backtick `` u need not give \n or escape
console.log(newmsg);

let newmsg2 = `Final Amount is ${x}  
USD`
console.log(newmsg2);









