// Count the number of properties.

// Input:
// let student = {
//     name: 'Ariana Grande',
//     age: 21,
//     city: 'Gaibandha',
//     isStudent: true
// };


let student ={
    name: "Ariana Grande",
    age:21,
    city: "Gaibanda",
    isStudent: true
}

const studentkey=Object.keys(student)

for(i=1; i<=studentkey.length; i++){
    console.log(i)
}