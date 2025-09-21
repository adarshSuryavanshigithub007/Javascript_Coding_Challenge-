
const palindrome = (str)=>{
  const stringValue = str.split("").reverse().join("")
  return  str == stringValue
}

console.log(palindrome("TENET")) 
console.log(palindrome("ADARSH")) 


