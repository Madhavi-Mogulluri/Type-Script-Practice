export class User{

public name :string;
public age :number;
public salary:number;
readonly shares:number =1000;

constructor(name:string,age:number,salary:number){
    this.name = name;
    this.age =age;
    this.salary =salary;


}


}