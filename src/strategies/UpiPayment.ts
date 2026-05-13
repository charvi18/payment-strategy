import { PaymentStrategy } from "./PaymentStrategy";

export class UpiPayment implements PaymentStrategy {

    constructor(private upiId: string) {}

    pay(amount: number): void {

        if(!this.upiId.includes("@")) {
            throw new Error("Invalid UPI ID");
        }

        if(amount > 5000) {
            throw new Error("Daily UPI limit exceeded");
        }

        console.log(`Paid ₹${amount} using UPI`);

    }

}