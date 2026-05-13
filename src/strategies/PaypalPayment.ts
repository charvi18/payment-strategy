import { PaymentStrategy } from "./PaymentStrategy";
export class PaypalPayment implements PaymentStrategy{
    constructor( private email:String){}
    pay(amount:number):void{
        if(!this.email.includes("@")){
            throw new Error("invalid mail");
        }
      console.log(`Paid ₹${amount} using PayPal`);
    }
}