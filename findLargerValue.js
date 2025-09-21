
const largervalue = (arr)=>{
  
  let largerNumber = [0]
  
  for (let i = 0; i < arr.length; i++) {
    if(arr[i] > largerNumber)
    largerNumber = arr[i]
  }
  return largerNumber
  
}

const arr = [1,29,0,90,80,555]
console.log(largervalue(arr))

//Method 2

const findLargerValue = Math.max(...arr)

console.log(findLargerValue)