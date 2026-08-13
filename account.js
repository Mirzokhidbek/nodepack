const moment= require("moment");

class Account {
  #amount;
  #account_id;

  constructor(name, amount, account_id) {
    this.name = name;
    this.#amount = amount;
    this.#account_id = account_id;
  }


  tellMeBalance() {
    console.log(`Sizning hisobingizdagi qoldiq:`, this.#amount);
    return this.#amount;
  }

  withdrawMoney(amount) {
    if (this.#amount > amount) {
      this.#amount -= amount;
      console.log(`Hisobdan ${amount} yechildi va qoldiq ${this.#amount}`);
    } else {
      console.log(`Sizning balansingizdagi pul yetarli emas: ${this.#amount}`);
 }
  }

    depositMoney(amount) {
      this.#amount += amount;
      console.log(`Hisobga ${amount} qo'shildi va qoldiq ${this.#amount}`);
    }
    giveMeDetails() {
      console.log(`Account ID: ${this.#account_id}, Name: ${this.name}, Balance: ${this.#amount}`);
    }

    static TellMeAboutClass() {
      console.log("This is a class for managing bank accounts.");
    }
    static TellMeTime() {
      const currentTime = new Date();
      console.log(`Current time: ${moment(currentTime).format("YYYY-MM-DD HH:mm:ss")}`);
   
    }
  }
  
module.exports = Account;