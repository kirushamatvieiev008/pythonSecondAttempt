// let index1 = 0;
// let index2 = 0;
// let index3 = 0;
// let index4 = 0;
// let index5 = 0;
// let index6 = 0;
// let index7 = 0;
// let index8 = 0;
// let i = 0;


for (let i = 0; i < 99999999; i ++) {
    if (i < 10) {
        console.log(`0000000${i}`);
        
    } else if (i < 100) {
        console.log(`000000${i}`);
    } else if (i < 1000) {
        console.log(`00000${i}`);
    } else if (i < 10000) {
        console.log(`0000${i}`);
    } else if (i < 100000) {
        console.log(`000${i}`);
    } else if (i < 1000000) {
        console.log(`00${i}`);
    } else if (i < 10000000) {
        console.log(`0${i}`);
    } else if (i < 100000000) {
        console.log(`${i}`);
    } 
}


