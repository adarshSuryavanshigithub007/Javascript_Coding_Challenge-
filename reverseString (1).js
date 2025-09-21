const reverseString = (str)=>{
    return str.split("").reverse().join("")
}

const stringing = "A paragraph"

const result = reverseString(stringing)
console.log(result)