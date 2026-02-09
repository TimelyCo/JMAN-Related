// Store a reference to the <h1> in a variable
/*const myHeading = document.querySelector("h1");
// Update the text content of the <h1>
myHeading.textContent = "Hello world!";*/

let p = {name:"anmol-main"}
let q=p;

p.name='shagun-main'
let p = {name:"anmol-dev"}
let q=p;

p.name='shagun-dev'

console.log(p)
console.log(q)

createCourse('dsa')
console.log(x)
function createCourse(course){
    console.log('creating'+course)
}
var x=10
createCourse('hld')
createCourse('lld')


let sum = function(a,b){
    return a+b
}

let diff = function(a,b){
    return a-b;
}


function operate(opsFunc,a,b){
    return opsFunc(a,b)
}

console.log(operate(sum,45,5));
console.log(operate(diff,45,5));


//function+lexical scope=closures

