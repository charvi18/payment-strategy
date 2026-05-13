import { PaymentContext } from "./context/PaymentContext";
import { CreditCardPayment } from "./strategies/CreditCardPayment";
import { UpiPayment } from "./strategies/UpiPayment";
import { PaypalPayment } from "./strategies/PaypalPayment";

const paymentContext = new PaymentContext(
    new CreditCardPayment("11234567890123456")
);

paymentContext.processPayment(5000);

paymentContext.setStrategy(new UpiPayment("902@pytes"));
paymentContext.processPayment(2000);

paymentContext.setStrategy(new PaypalPayment("c@gmail.com"));
paymentContext.processPayment(7000);