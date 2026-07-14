// 3 ways to write. afunciton 

// 1. normal funciton 

function add (a,b){
    return a-b;
}
console.log(add(2,9));

//2. funcitons expressions = mie variable anme ke age const lgado or left mei likho



const multiply=function(a,b){
    return a*b;
}
console.log(multiply(6,7));

//3. Arrow funcitons = remmember fucniton word htado

const divide = (a,b)=>{
    return a/b;
}

console.log(divide(20,8))

const add1 = (a,b)=> a+ b;//short way of writing 


function sayHello(){
    console.log("hello world");
}

sayHello();

function square(a){
   return a*a;
}
console.log(square(8));

function isEven(a) {
    if(a%2==0){
        console.log("even");
    }
    else{
        console.log("odd");
    }
}

isEven(20);


function findLargest(a,b){
    if(a>b){
        console.log("greater");
    }
    else{
        console.log("smaller");
    }
}
findLargest(4,22);


function multiply1(a,b){
    return a*b;
}
console.log(multiply1(3,12));