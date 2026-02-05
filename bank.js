const bankAccount=
{
  name:"chetu",
  aNo:1234567890,
  branch:"Veeranapalya",
  IFSC:"icic0015CM1998",
  balanace:1000,

deposite:function(amount)
{
   this.balance=this.balance+amount //iniside the method
   console.log("amount deposited"+this.balances)
}

}

console.log(bankAccount)
bankAccount.deposite(2000) //method call object