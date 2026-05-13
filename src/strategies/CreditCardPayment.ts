import { PaymentStrategy } from "./PaymentStrategy";

export class CreditCardPayment implements PaymentStrategy {

    constructor(private cardNumber: string) {}

     pay(amount: number): void {

        if(this.cardNumber.length !== 16) {
            throw new Error("Invalid card number");
        }

        console.log(`Paid ₹${amount} using Credit Card`);
    }

}