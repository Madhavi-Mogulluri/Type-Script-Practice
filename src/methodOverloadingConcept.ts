// crete prototype and implement the method signature

export class calculator{
    add(x:number,y:number):number;
    add(x:string,y:number):string;
    add(x:string,y:boolean):string;


    add(x:any,y:any):any{
        return x+y
    }
}
let c1 = new calculator();

let r1 = c1.add('hello',true);
console.log(r1);

class Ecom{
    search(name:string,color:string):string[];
    search(name:string,price:number):string[];
    search(name:string,price:number,sellar:string):string[];
    search(name:string,color:string,sellar:string,zip:number):string[];


    search(name:string,colororprice:string|number,sellar?:string,zip?:number):string[]{
        return ["macbook","imac","ipad"]
    }

   

}

let ec = new Ecom();
let res:string[]= ec.search("iphone","rose")
console.log(res);