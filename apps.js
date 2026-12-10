function binaryToDec(x) {
let dec=0;
for (let i=0;i<x.length;i++){
    dec=dec*2+Number([i])
}
return dec
}
console.log(binaryToDec("100010"));
