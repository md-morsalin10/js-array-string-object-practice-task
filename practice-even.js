// Write a JavaScript code to get the even numbers from an array using any looping technique.
// Input: const numbers = [12, 98, 5, 41, 23, 78, 46];

// Output:
// [12, 98, 76, 46]


let numbers = [12, 98, 5, 41, 23, 78, 46];

let num =[]
for( i=0; i<numbers.length; i++ ){
     if(numbers[i]%2===0){
        // console.log(numbers[i])
        num.push(numbers[i])
     }
}
// console.log(num)









// Write a JavaScript code to get the even numbers from an array using any looping technique.
// Input: const numbers = [12, 98, 5, 41, 23, 78, 46];

// Output:
// [12, 98, 76, 46]


let nam = [12, 65, 52, 65, 35, 64, 62,68, 25, 32, 25, 24]

let numb=[];

for(i=0; i<nam.length; i++){
    if(nam[i]%2===1){
        // console.log(nam[i])
        numb.push(nam[i])
    }
}
console.log(numb)

