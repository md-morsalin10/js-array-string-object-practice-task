

let mobile ={
    Brand: "Samsung",
    Color: "Black",
    Price: 20000,
    configuration:{
        ram: 8,
        rom: 120

    }
}

let mobileKey =Object.keys(mobile)

for(i=0; i<mobileKey.length; i++){
    let value = mobile[mobileKey[i]];
    console.log(mobileKey[i],":", value);
}