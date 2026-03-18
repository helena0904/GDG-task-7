
 var age = 22;
 var region = "East";
 var subtotal = 150;

 var taxRate = 0.08;


 var discount = 0;

 if (region === "East") {
     discount = 15;
 }

 var tax = subtotal * taxRate;

 var finalAmount = subtotal + tax - discount;

 console.log("Customer Age:", age);
 console.log("Region:", region);
 console.log("Subtotal: $" + subtotal);
 console.log("Sales Tax: $" + tax);
 console.log("Discount: $" + discount);
 console.log("Final Amount to Pay: $" + finalAmount);

if (discount > 0) {
    console.log("Eligible for regional discount: Yes");
} else {
    console.log("Eligible for regional discount: No");
}