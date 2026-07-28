const base = 5;
const height = 10;
const area = (base * height ) /2;
console.log('The area of the triangle is' ,area)

const pi = Math.PI;
const radius = 6;
const areac = pi* radius*radius
console.log('The area of the circle is' ,areac)

const a = 2;
const b = 3;
const h = 5;
const areat = a + b ;
const areaa = areat / 2;
const tarea = areaa * h;
console.log('The area of the trapezoid is' ,tarea)

const aaa = 2
const are = 5 * (5+2 * Math.sqrt(5))
const parea = 0.25 * Math.sqrt(are) * aaa * aaa
console.log('The area of the Pentagon is' ,parea)

const aa = 4
const dare = 2.5 * aa * aa
const darea = dare * Math.sqrt(5 + 2 * Math.sqrt(5))
console.log('The area of the decagon is' ,darea)

const l =  2
const w = 3
const hh = 4
const pyarea1 = l*w + l * Math.sqrt( Math.pow(w/2 , 2) + (hh*hh))
const pyarea2 = w * Math.sqrt(Math.pow(l/2 , 2) + (hh*hh))
const pyarea = pyarea1 + pyarea2
console.log('The area of the pyramid is' ,pyarea)