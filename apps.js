/* function binaryToDec(x) {
let dec=0;
for (let i=0;i<x.length;i++){
    dec=dec*2+Number(x[i])
}
return dec
}
console.log(binaryToDec("100010"));
function decimalToBin(x){
    let binary=0;
    while (binary>0) */
/* sequencing
    Selection
    iteration  */
let x=[1,2,6,9,5];
let y=[1,6,3,8];
let z=[];
z=[...x];
y.forEach((el)=>{
    if(!z.includes(el)) {
        z.push(el);
    }
   
});
