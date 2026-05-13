export interface PaymentStrategy{
    pay(amount:number) : void;
}//common contract everyone should follow