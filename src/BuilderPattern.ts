export class Amazon{
    private Amazon(){}; //it will restrict creation of object

    login(): Amazon{
        console.log("log in to the app");
        return this;
    }
    
    search(productName:String) : Amazon {
    console.log("searching the product" + productName);
    return this;
    }
    
    addToCart() : Amazon{
        console.log("added to cart");
        return this;
    }
    payment(): Amazon {
    console.log("pay by card");
    return this;
    }
    logout(): Amazon{
    console.log("logout");
    return this;
    }
    public static getInstance(): Amazon{
        
        return new Amazon;
    }

    build():void{
        console.log("close the session");
    }
    
    
    }
    
 Amazon.getInstance().login()
 .search('macbook')
 .addToCart()
 .payment()
 .logout()
 .build()