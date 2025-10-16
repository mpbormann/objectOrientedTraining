interface PaymentProcessor {
  processPayment(amount: number): void;
}

class CreditCardPayment implements PaymentProcessor {
  processPayment(amount: number): void {
    console.log(`Paid ${amount} with Credit Card`);
  }
}

class PayPalPayment implements PaymentProcessor {
  processPayment(amount: number): void {
    console.log(`Paid ${amount} with PayPal`);
  }
}

// Polymorphism in action
function checkout(processor: PaymentProcessor, amount: number) {
  processor.processPayment(amount);
}

checkout(new CreditCardPayment(), 100);
checkout(new PayPalPayment(), 200);