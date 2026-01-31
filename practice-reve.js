// Reverse the words of a sentence. Only the position of the word will be reversed. check out the output
// Input: const statement = 'I am a hard working person'

// Output:
// 'person working hard a am I'

let statement = " I am a hard working person"

// console.log(statement.split(' ').reverse().join(" "))

let word = statement.split(" ")
let result = ' '

for(i=word.length-1; i>=0; i--){
    // console.log(word[i])
    result = result+word[i];
    if(i>0){
        result=result+" "
    }
}
console.log(result)

