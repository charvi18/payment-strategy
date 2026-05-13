import { PaymentStrategy } from "./PaymentStrategy";

export class CreditCardPayment implements PaymentStrategy {

    constructor(private cardNumber: string) { }

    pay(amount: number): void {


        if (this.cardNumber.length !== 14) {
            throw new Error("invalid card number");
        }

        console.log(`Paid ₹${amount} using Credit Card`);
    }


}