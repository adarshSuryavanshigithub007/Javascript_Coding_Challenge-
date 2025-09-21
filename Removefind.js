
  const arr = [1,2,3,4,5,5,6,7,8,7,2,3]
  // console.log(arr)
  
  const unique = arr.filter((value,idx)=>{
    return arr.indexOf(value) === idx
  })
  console.log(unique)
  
  // find dublicate value
  
  const findValue = arr.filter((value,idx)=>{
    return arr.indexOf(value) !== idx
  }) 
  
  console.log(findValue)

  const loopMethod = (arr)=>{

    let dublicate = []

    for (let i = 0; i < arr.length; i++) {
      console.log( "Array",arr[i])
      if(arr[i] !== arr[i]){
        console.log("first>>>",dublicate.includes(arr[i]))
      }
      
    }
    console.log("dublicate",dublicate)
  }

  loopMethod(arr)
  
  