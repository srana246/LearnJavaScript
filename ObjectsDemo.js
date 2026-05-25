let obj1 = {}
console.log(typeof obj1)

let obj2 = {
    "Name":"Suraj Rana",
    "Address":"Mumbai",
    "Number":"9890289834",
    status:false
}

console.log(typeof obj2)
console.log(obj2)
console.log(obj2.Name)
console.log(obj2.Number)
console.log(obj2.status)

console.log(obj2["Name"])
console.log(obj2["Number"])
console.log(obj2["status"])
console.log(obj2["salary"])

obj2.salary = 1000
obj2.exp = 1
console.log(obj2)

delete obj2.salary
console.log(obj2)

console.log("=====================")

let obj3 = {
    "State":"Maharashtra",
    "Country":"India"
}

obj2.fullAddress = obj3

console.log(obj2)

obj2.myFamily = ["M1","M2"]
console.log(obj2)

console.log(obj2["fullAddress"]["Country"])    //or obj2.fullAddress.Country
console.log(obj2.myFamily[1])

obj2.myfunction = function()
{
    console.log("I am from function")
}

console.log(obj2);

obj2.myfunction()

console.log("=====================")

let suraj = obj2
console.log(suraj)

delete obj2.fullAddress
console.log(obj2)
console.log(suraj)






