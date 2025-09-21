const isOddEven = (num)=>{
  
  if(num%2 == 0){
    console.log("eventNumber",num)
  }else{
    console.log("oddNumber",num)
  }
  
}

const Result = isOddEven(31)

const numbers = [1,2,3,4,66,8,4,3,9,77,7]

const ischeckValue = (arr)=>{
  let even = []
  let odd = []
    for (let i = 0; i < arr.length; i++) {
      if(arr[i]%2 == 0){
        console.log("is even numbers",arr[i])
        even.push(arr[i])
      }else{
        console.log("is Odd numbers",arr[i])
        odd.push(arr[i])
      }
    }
    console.log("event collection",even)
    console.log("Odd collection",odd)
  
}
ischeckValue(numbers)


