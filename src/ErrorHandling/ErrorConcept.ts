let num = 9/0 // run time gives infinity


function m1():void{
    console.log("m1 method");
    m2();
}

function m2():void{
    console.log("m2 method");
    m3();
}

function m3():void{
    console.log("m3 method");
    try{
        throw new Error()
}
catch(error){
    console.log(error);
}
finally{
    console.log("logout");
}
}

m1();

console.log("bye");