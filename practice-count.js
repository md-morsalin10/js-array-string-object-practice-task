let text = "I love Bangladesh Bangladesh is a beautiful country All over the World"

let aCount =0;


// for(i=0; i<text.length; i++){
//     if(text[i].toLocaleLowerCase()== "a" ){
//         aCount+=1;
//     }
// }
// console.log(aCount)

let bCount = 0;
for( i=0; i<text.length; i++){
    if(text[i].toLocaleLowerCase()=="a"){
        aCount++;
    }
    if(text[i].toLocaleLowerCase()=="b"){
        bCount++;
    }
}
console.log("Number of a" ,aCount,"Number of b", bCount)