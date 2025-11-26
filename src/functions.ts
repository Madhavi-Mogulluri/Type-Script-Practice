function add(x:number,y:number):number{
    return x+y
}

let s1:number  = add(10,20);
console.log(s1);

function clickonElement(element : string):void{
    console.log(`clicking on element ${element}`);
}

clickonElement('login btn')
/**
 * 
 * @param isElemendisplyed is boolean
 * @returnstrue or false 
 */
function elementisDisplayed(element:string,timeout:number):boolean{
    let isElemendisplyed =true
    if(isElemendisplyed){
        console.log(`click on element on ${element}with in the ${timeout}`);
        return true
    }
    else{
        console.log("ele not found");
        return false
    }
}
elementisDisplayed('login',5000)

//return Array

function getData (): string[]{
    return["macbook","products"] 
}

let arr :string[]= getData();
console.log(arr);

//function will never retrun anything

// function throwError(mesg:string): never{
//     throw new Error(mesg)
// }

//throwError("nullpointer exception")

//infinite loop

// function run():never {
//     while(true){
//         console.log("keep running");
//     }
// }
// run();
//return an object

function getUserData(): {} {
    return {
        name:'madhu',
        age:35
    }
}
let user = getUserData();
console.log(user);