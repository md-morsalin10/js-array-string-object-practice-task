//****Write a JavaScript code to reverse the array colors without using the reverse method.

// Input: const colors = ['red', 'blue', 'green', 'yellow', 'orange']

// Output:

// ['orange', 'yellow', 'green', 'blue', 'red']
// 


let colors = ['red', 'blue', "green", 'yellow', 'orange'];

let rev =[];

for(i=colors.length -1; i>=0; i--){
    // console.log(colors[i])
    rev.push(colors[i])
}
console.log(rev)