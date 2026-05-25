const os = require("os") //uding inbuilt modules
const assert = require("assert")

console.log(os.platform())
console.log(os.type())
console.log(os.hostname())

assert(50>60,"Assertion failed")