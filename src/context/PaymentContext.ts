import { PaymentStrategy } from "../strategies/PaymentStrategy";

export class PaymentContext {

    private strategy: PaymentStrategy;

    constructor(strategy: PaymentStrategy) {
        this.strategy = strategy;

    }

    setStrategy(strategy: PaymentStrategy): void {
        this.strategy = strategy;//payment method change instantly
    }

    processPayment(amount: number): void {
        try {
            if (this.strategy == null) {
                throw new Error("No payment strategy found");
            }
            if (amount <= 0) {
                throw new Error("invalid amount")
            }
            this.strategy.pay(amount); //polymorphism 
            console.log("successful payment")

        }
        catch {
            console.log("error in processing");
        }

    }
}