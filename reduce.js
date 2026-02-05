
//function
let array=[1,2,3,4,5,6,7,8]

function demo(n)
{
return n%2==0;
}
array.filter(demo)
     .forEach(n=>console.log(n))


 ///function using arrow and map is used to modify the data
let array=[1,2,3,4,5,6,7,8]
array.filter(n=>n%2==0)
     .map(n=>n*2)
     .forEach(n=>console.log(n))


// reduce function method
let array=[1,2,3,4,5,6,7,8]
let r1=array.filter(n=>n%2==0)
     .map(n=>n*2)
     .reduce((a,b)=>a+b)
     console.log(r1))


// we can reduce in one line
let array=[1,2,3,4,5,6,7,8]
let r1=array.filter(n=>n%2==0).map(n=>n*2).reduce((a,b)=>a+b)
console.log(r1)) // y we are not using forEach loop means we need all tht code in one line so we used console.log to get all like fillter and map and reduce
