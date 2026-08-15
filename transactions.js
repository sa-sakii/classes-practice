class BankAccount {
  constructor() {
    this.balance = 0;
    this.transactions = [];
  }

  deposit(amt) {
    if (amt <= 0) {
      return "Deposit amount must be greater than zero.";
    }
    if (amt > 0) {
      this.transactions.push({ type: "deposit", amount: amt });
      this.balance += amt; 
      return `Successfully deposited $${amt}. New balance: $${this.balance}`;
    }
  }

  withdraw(amt) {
    if (amt <= 0 || amt > this.balance) {
      return "Insufficient balance or invalid amount.";
    }
    if (amt > 0) {
      this.transactions.push({ type: "withdraw", amount: amt });
      this.balance -= amt;
      return `Successfully withdrew $${amt}. New balance: $${this.balance}`;
    }
  }

  checkBalance() {
    return `Current balance: \$${this.balance}`;
  }

  listAllDeposits() {
    let result = "Deposits: ";
    this.transactions.forEach((t) => {
      if (t.type === "deposit") {
        result += t.amount.toString() + ",";
      }
    })

    if (result.endsWith(",")){
      result = result.slice(0, result.length-1);
    }

    return result;
  }

  listAllWithdrawals() {
    let result = "Withdrawals: ";
    this.transactions.forEach((t) => {
      if (t.type === "withdraw") {
        result += t.amount.toString() + ",";
      }
    })
    
    if (result.endsWith(",")){
      result = result.slice(0, result.length-1);
    }

    return result;
  }
}

const myAccount = new BankAccount();

myAccount.deposit(12000);
myAccount.withdraw(8000);
myAccount.withdraw(3000);
myAccount.withdraw(1000);
myAccount.deposit(1000);

console.log(myAccount.listAllDeposits());
console.log(myAccount.listAllWithdrawals());
