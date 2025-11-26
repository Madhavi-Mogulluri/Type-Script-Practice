class Customer {
//user able to create the object only once, private variable should be declared to return new instance

private constructor(){}; // no one able to create instance outside of the class
private static customer : Customer ;

public static getinstance(): Customer {
    if(Customer.customer == null) {
        Customer.customer = new Customer();
    }
    return  Customer.customer
}

    public getinfo() : void{
        console.log("getting info");
    }

}

let c1 = Customer.getinstance();

Customer.getinstance().getinfo();
// this pattern is useful to acheive single run in multithread env,
// it will prevent paralell executio
// real world examplse- using atm machine, coffee machine or sso sign in
// api automation we can use