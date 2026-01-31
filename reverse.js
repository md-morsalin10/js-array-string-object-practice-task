




let numbers = [1,2,3,4,5,6,7,8,9]
// console.log(numbers.reverse())
// Normal reverse
// const num = numbers.reverse();
// console.log(num)


// for of loop
let rev =[];
for(let num of numbers){
    // console.log(num)
    rev.unshift(num)
}
console.log(rev)


// for loop 
let revs =[];
for( i=0; i<numbers.length; i++){
    console.log(numbers[i])
    revs.unshift(numbers[i])
}
// console.log(revs)

let reverse =[]

for(i=numbers.length -1; i>=0; i--){
    console.log(numbers[i])
    reverse.push(numbers[i])
}
console.log(reverse)