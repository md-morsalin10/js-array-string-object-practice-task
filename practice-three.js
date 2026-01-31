// Use a for...of loop to concatenate all the elements of an array into a single string.
// Input: var numbers = ['Tom', 'Tim', 'Tin', 'Tik']

// Output:
// 'TomTimTinTik'

let names = ['Tom', "Tim", "Tin", "Tik"]

let nam = " "

for(const letter of names){
    // console.log(letter)
    nam =letter+nam;
    
}
console.log("'"+nam+"'")