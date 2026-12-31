const numbers: number[] = [12, 7, 0,-3]

for(let i:number=0;i<numbers.length;i++){
    if(numbers[i]<0){
        console.log("Number less that 0.")
    }
    else if(numbers[i]%2 === 0){
        console.log("Even Number.")
    }
    else{
        console.log("Odd Number.")
    }
}