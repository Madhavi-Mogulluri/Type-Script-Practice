
let username :string ="madhu"
console.log(username);
//declaring array
let arr:number[] =[1,2,3,4,5];
//with generics

let myarr :Array<string> =["tanu","madhu"]
//tuple-heterogenous array with fixed length
let tu: [string,number,boolean] =["test",3,true];
tu.push(40); //loosely tupled,can add more data
console.log(tu);
//tuple elements
let tu1 : [name:string,id:number,salary:number] =["ram",101,12.33]
//enum -collection of constants
enum Browser{
    chrome = 'google chrome',
    firefox = 'mozilla',
    edge = 'microsoft'
}

enum Env {
    qa ='qa env',
    dev ='dev env'
}
console.log(Env);
//any-can give any
let data :any =45;
data ="test";
data = true 
//unknown-type of value is not known, decide at the run time

let s1: unknown ="hello"

if(typeof s1 == 'string'){
    s1.toLowerCase
}

function add(x:number,y:number):number{
    return x+y
}

let app : [string,number] = ['madhu',67]
console.log(app);