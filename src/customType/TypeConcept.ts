 type Mystatus = "pending"| "incomplete"|"completed"

 let orderStatus: Mystatus  = "pending";


 type userId = string | number;

 let cusID:userId = 123;
 let MyUserID :userId ="as1234";

 //object type

 type user = {
    name:string,
    id:number,
    salary:number,
    isactive:boolean,
    date :Date

 }

 let user1: user ={
     name: "tom",
     id: 123,
     salary:12.33 ,
     isactive: false,
     date: new Date()
 }

 console.log(user1);
 