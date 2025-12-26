function bank(initial){
  let balance = initial;
 let history =[];
 
 return {
  deposit : function(amount){
    balance+=amount;
   history.push(`success: ${amount} is deposited`);
  },
  withdraw : function(amount){
    if(amount>balance){return `Insufficient balance ${balance}`}
    balance-=amount;
     history.push(`success: ${amount} is withdrew`);
  },
  saving : function(){
    return balance;
  },
  getHistory : function(){
    return history;
  }
 };
}

const client=bank(1000);
// client.deposit(20);
// client.withdraw(50);
// console.log(client.saving());
// console.log(client.getHistory());
// client.deposit(1000);
// console.log(client.saving());
// client.deposit(2030);
console.log(client.withdraw(5000));
console.log(client.saving());