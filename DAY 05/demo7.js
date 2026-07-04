//pass func as arguement

function fun1(){
    console.log("func 1 called");
}
function fun2(number){
    number();
   
}
fun2(fun1);