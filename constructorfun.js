function Demo(name,age)
{
  this.name=name;
  this.age=age;
  this.java=function()
  {
    console.log("constructor")
  }
}
let obj1=new Demo("Chetana",25)
let obj2=new Demo("chetu",18)
console.log(obj1)
console.log(obj2)
obj1.java()
