let arr = [10,20,30,"Suraj",true]
console.log(arr);
console.log(typeof arr);
console.log(arr[3]);
console.log(arr[5]);
console.log(typeof arr[4]);
console.log(arr.length);
console.log(arr[arr.length-2]);

console.log(arr.push(100));  //Adds element at the end of array and returns the length
console.log(arr);

console.log(arr.unshift(200));  //Adds element at the start of array and returns the length
console.log(arr);

console.log(arr.pop());  //Removes last element
console.log(arr);

console.log(arr.shift());  //Removes first element
console.log(arr);

console.log(arr.splice(1,2));  //This will remove 2 elements starting from index 1
console.log(arr);

let arr2 = [10,"ABC",true,undefined]
let arr3 = [100,"DEF",false,null]
arr2.push(arr3)    //This will add arr3 at the end of arr2
console.log(arr2);
console.log(arr2[4]);
console.log(arr2[4][1]);

let obj1 = {
    "fname":"Suraj","lname":"Rana"
}

arr2.push(obj1)
console.log(arr2)
console.log(arr2[5])
console.log(arr2[5].fname)
console.log(arr2[5]["fname"])

console.log("======================")

let arr4 = [100,"DEF",false,null]
for (let i=0;i<arr4.length;i++)
{
    console.log(arr4[i]);
    
}
