//DARSDA ISHLANISHI KERAK BO’LGAN MASALALAR

//if1
let e = 4
if (e > 0){
    e = e+1
}else{
    e = e-2
}
console.log(e)

//if2
let a = 10;
let b = -5;
let c = 2;

let musbat = 0;
let manfiy = 0;

if (a > 0){ musbat++}
if (a < 0){ manfiy++}

if (b > 0){ musbat++}
if (b < 0){ manfiy++}

if (c > 0){ musbat++}
if (c < 0){ manfiy++}

console.log("Musbat sonlar soni: " + musbat);
console.log("Manfiy sonlar soni: " + manfiy);

//if3
let d = 5;
let f = 17;
let s = 10;

let engkichik = Math.min(d, f, s);
let engkatta = Math.max(d, f, s);

console.log("Eng kichik son: " + engkichik);
console.log("Eng katta son: " + engkatta);

//if4
let y = 4; 
let x = 6; 
let z = 4; 

if (y === x) {tartibRaqami = 3;}
else if (y === z) {tartibRaqami = 2;} 
else {tartibRaqami = 1;}

console.log("Qolgan sonning tartib raqami:", tartibRaqami);

//if5
let u = 5

if (u < -2 || u > 2){ u = u * 2}
else {u = u * -3}

console.log(u)

//if6
let w = 7;
let natija = "";

if (w === 0) {
natija = "nol";
} else if (w > 0) 
{if (w % 2 === 0) 
{natija = "musbat juft";} 
else {natija = "musbat toq";}
}
else {
if (w % 2 === 0) 
{natija = "manfiy juft";} 
else {natija = "manfiy toq";}
}

console.log(natija); 

//UYGA VAZIFA

//if1
let m = 7

if (m > 0){
    m = m + 1
} else {
    m = m
}

console.log(m)

//if2
let n = 4

if (n > 0){
n = n + 1
} else if (n < 0){
n = n - 2
} else if (n == 0){
n = 10
}

console.log(n)

//if3
console.log("Musbat sonlar soni: " + musbat);
console.log("Manfiy sonlar soni: " + manfiy);

//if4
let r = 8
let v = 2

let engKattasi = Math.max(r, v)

console.log("Eng Katta son:", engKattasi)

//if5
let engKichigi = Math.min(r, v)

console.log("Eng Kichik son:", engKichigi)

//if6
let number_1 = 80
let number_2 = 23

let kichigi = Math.min(number_1, number_2)
let kattasi = Math.max(number_1, number_2)

console.log("Eng Kichigi:", kichigi, "Eng Kattasi:", kattasi)

//if7
let A = 20
let B = 10

if ( A > B){
    B = B + A
}

console.log("A =",A,"B =", B)

//if8
let C = 8
let D = 7

if( C !== D){
    C = C + D
    D = D + C
} else {
    C = 0
    D = 0
}

console.log(C, D)

//if9
let E = 10
let R = 12

if (E !== R){
    E = Math.max(E, R)
    R = Math.max(E, R)
} else{
    E = 0
    R = 0
}

console.log(E, R)

//if10
let g = 6
let h = 9
let k = 3

console.log("Sonlarning kichigi:", Math.min(g, h, k))

//if11
let j = 10 
let p = 5
let q = 15;

let sum = j + p + q;
let max = Math.max(j, p, q);
let min = Math.min(j, p, q);

let ortacha = sum - max - min;

console.log("O'rtacha son:", ortacha);