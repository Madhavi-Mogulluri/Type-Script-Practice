class Shop {
// restrict object creation out of class

private constructor(){};
// it will aslo sequential execution, because static in nature
public static builder(): Shop{
    return new Shop();
}

login(): Shop{
    console.log("log in to the app");
    return this;
}
search(): Shop{
    console.log("searchin a product");
    return this;
}
addtoCart(): Shop{
    console.log("adding to cart");
    return this;
}
payment(): Shop{
    console.log("pay using cc");
    return this;
}
logout(): Shop{
    console.log("logout from the app");
    return this;
}

}

Shop.builder()
    .login()
    .search()
    .addtoCart()
    .payment()
    .logout()