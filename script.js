//variable declaration
let name="Ramesh";
let age=25;
let isStudent=true;

console.log(name);
console.log(age);
console.log(isStudent);

//conditional statement
if(age>=20){
    console.log("Eligible.");
}else{
    console.log("Not eligible.");
}

//loop stmts
//1.for loop
for(let i=0;i<5;i++){
    console.log(i);
}
//2.while loop
let i=1;
while(i<100){
    i*=2;
    console.log(i);
}
//3.do-while loop
let j=1;
do{
    j*=2;
    console.log(j);
}while(j<100);

//function declaration
//model-1
let a=10;
let b=20;

console.log(a+b);

//model-2
function add(x,y){
    return x+y;
}
console.log(add(10,20));
console.log(add(5,15)); 

//function calls
function text(){ //function body
    console.log("Hello, World!");
}

text(); //function call