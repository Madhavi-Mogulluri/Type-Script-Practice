//prohibit creation of an object of this class and restrict parallel execution
// useful for sequential execution like api

class Amazon{
    private Amazon(){}; //it will restrict creation of object
    private static customer:Amazon;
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
        if(Amazon.customer ==null){
            Amazon.customer = new Amazon()
        }
        return Amazon.customer;
    }
    
    
    }
    
 Amazon.getInstance().login()
 .search('macbook')
 .addToCart()
 .payment()
 .logout()
    // builder pattern also same, but here we are restricting the creating the object to the user only once
    // in builder as many number of objects created by many users, so can use for ui automation