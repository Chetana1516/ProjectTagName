const bankAccount=
{
  name:"chetu",
  aNo:1234567890,
  branch:"Veeranapalya",
  IFSC:"icic0015CM1998",
  balance:1000,

deposite:function(amount)
       {
         this.balance=this.balance+amount //iniside the method
         console.log("amount deposited"+this.balances)
       },

balanceEnquiry:()=> console.log("Available balance is"+bankAccount.balance),

withdraw:function(amount)
        {
          if(amount<=this.balance)
        {
        this.balance=this.balance-amount
        console.log("amount withdraw " +this.balance)
        }
        else
        {
         console.log("insufficent balance")
        }
        }
}

//console.log(bankAccount)
bankAccount.deposite(2000) //method call object
bankAccount.balanceEnquiry()