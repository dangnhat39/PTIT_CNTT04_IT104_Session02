function checkEndString(longStr, shortStr) {
    return longStr.toLowerCase().endsWith(shortStr.toLowerCase());
}
console.log(checkEndString("Hello World", "world")); // true
console.log(checkEndString("JavaScript", "Script")); // true
console.log(checkEndString("JavaScript", "script")); // true
console.log(checkEndString("JavaScript", "Java"));   // false
console.log(checkEndString("TestCase", "CASE"));     // true



