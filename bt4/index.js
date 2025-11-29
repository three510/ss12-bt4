/* so chia het cho 5 dau tien trong day so
let fN = 0;
let sN = 1;
for (let i = 0 ; i < 20; i++){
    console.log(`lan lap thu ${i +1}`, fN);
    let toltal = fN + sN ;
    fN = sN ;
    sN = toltal ;
    if (fN % 5 === 0) {
        console.log(fN);
        break;
    }
}
*/
/*.........Day 20 so dau tien trog fibonacci.........................................*/

/*let count = 20
let firstNumber = 0
let secondeNumber = 1
let i = 0
while (i < count) {
     console.log(`Lan lap thu ${i + 1}`, firstNumber);
     let temp = firstNumber + secondeNumber
    firstNumber = secondeNumber
     secondeNumber = temp
     i++
}*/

/*.................tong cua 20 so dau tien torng fibonacci..............*/
/*
let fN = 0;
let sN = 1;
let sum = 0;
for (let i = 0 ; i < 20; i++){
    console.log(`lan lap thu ${i +1}`, fN);
    sum = sum + fN;
    let toltal = fN + sN ;
    fN = sN ;
    sN = toltal ;
}
console.log(`tong cua 20 so fibonacci dau tien la: `,sum);
*/



/*...........tong cua 30 dau tien chia het cho 7...................*/

/*let sum = 0;
for(let i = 7 ; i < 211 ; i=i + 7){
    console.log(i);
    sum = sum + i
}
console.log(`tong cua 30 so dau tien chia het cho 7 la `,sum);
*/

/*...........tim fizz va buzz........*/

for(let i = 1 ; i < 101 ; i ++){
    if (i % 3 ===0 && i % 5 ===0) {
        console.log(`FizzBuzz`);
    }
    else if (i % 3 ===0) {
        console.log(`Fizz`);
    }
    else if (i % 5 === 0) {
        console.log(`Buzz`);
    }
    else{
        console.log(i);
    }
}
