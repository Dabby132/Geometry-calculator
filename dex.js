const form = document.getElementById('triangle-form');
const resultElement = document.getElementById('result');


function CalculateTriangle(){
    const base = parseFloat(form.elements['b'].value);
    const height = parseFloat(form.elements['h'].value);

     if (!base || !height) {
        alert('pls, fill up the input field');
     } else {
        const areaofatriangle = height * Base/2;
        resultElement.innerHTML = `The area of the triangle is ${areaofatriangle.toFixed(2)}`;
     }

};

function CalculateTrapezoid(){
   const a = parseFloat(form.elements['a'].value);
    const b = parseFloat(form.elements['b'].value);
    const h = parseFloat(form.elements['h'].value);

     if (!a || !b || !h) {
        alert('pls, fill up the input field');
     } else {
         const tarea =  ((a + b) / 2) * h;
        resultElement.innerHTML = `The area of the trapezoid is ${tarea.toFixed(2)}`;
     }

};

function Calculatecircle(){
    const radius = parseFloat(form.elements['r'].value);

     if (!radius) {
        alert('pls, fill up the input field');
     } else {
         const areac =  Math.PI * radius ** 2;
        resultElement.innerHTML = `The area of the circle is ${areac.toFixed(2)}`;
     }

};

function Calculatepent(){
    const a = parseFloat(form.elements['a'].value);

     if (!a) {
        alert('pls, fill up the input field');
     } else {
         const parea = 0.25 * Math.sqrt(5 * (5 + 2 * Math.sqrt(5))) * a ** 2;

        resultElement.innerHTML = `The area of the pentagon is ${parea.toFixed(2)}`;
     }

};

function CalculatePY(){

    const l = parseFloat(form.elements['l'].value);
    const w = parseFloat(form.elements['w'].value);
    const h = parseFloat(form.elements['h'].value);

    if (!l || !w || !h) {

        alert("Please fill all input fields.");

    } else {

        const pyarea1 = l*w + l * Math.sqrt( Math.pow(w/2 , 2) + (h*h))
         const pyarea2 = w * Math.sqrt(Math.pow(l/2 , 2) + (h*h))
         const pyarea = pyarea1 + pyarea2
        resultElement.innerHTML =
        `The area of the pyramid is ${pyarea.toFixed(2)}`;

    }

}
function CalculateDecagon(){
    const d = parseFloat(form.elements['d'].value);

     if (!d) {
        alert('pls, fill up the input field');
     } else {
        
         const darea =2.5 * d ** 2 *Math.sqrt(5 + 2 * Math.sqrt(5));

        resultElement.innerHTML = `The area of the decagon is ${darea.toFixed(2)}`;
     }

};