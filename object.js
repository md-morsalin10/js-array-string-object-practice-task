

let student ={
    name: "Shakib",
    Class: 10,
    Roll: 75,
    Section:"Day",
    Address:{
        District: "Nilphamari",
        Division: "Rangpur",
        Thana: "Nilphamari"
    }
}

// for(const keys in student){
//     console.log(keys,":", student[keys])
// }


const stkey =Object.keys(student)

for(i=0; i<stkey.length; i++){

    let value = student[stkey[i]]
    console.log(stkey[i], ":" ,value)

}