let text = "I love programming"
console.log(text.toLocaleLowerCase())
console.log(text.toLocaleUpperCase())


let name = "Shakib"
let cricketer = "ShAKIB"

if(name.toLocaleLowerCase() === cricketer.toLocaleLowerCase()){
    console.log("He is Number one All Rounder")
}
else{
    console.log("He is not a cricketer")
}


let book = " Math"
let subject = "  Math  "

if(book.trim()===subject.trim()){
    console.log("I will pass this time")
}
else{
    console.log("fail")
}

