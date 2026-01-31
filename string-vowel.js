

const text = "hello i am morsalin I love to learning programming language"

let count = 0;


for(const letter of text){
    if("aeiou".includes(letter)){
        count++;
    }
}
console.log(count)