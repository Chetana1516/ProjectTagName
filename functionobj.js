let person=
{
   name:"chetu",
   age:18,
   getConfig:function()
        {
          console.log(this.age)
        }
   }
   let person1=
   {
      name:"Abhi",
      age:19,
      getConfig:function()
           {
             console.log(this.name)
           }
      }
      function one (person,person1)
      {
       if(person.age > person1.age)
       {
          console.log(person)
       }
       else
       {
           console.log(person1)
       }
      }
      one(person,person1)