//let array=[1,5,3,6,7,4]
//array.push(30,20,10)
//console.log(array)
//array.pop(3)
//console.log(array)
//array.unshift(80)
//console.log(array)
//array.shift()
//console.log(array)
//array.splice()
//console.log(array)
//array.splice(2,1)
//console.log(array)
//array.splice(2,1,21)
//console.log(array)
//array.splice(2,1,23,33,44)
//console.log(array)



//let array=[3,4,5,,2,6,8,4,2]
//for(let a of array)
//{
//console.log(a)
//}

//for(let a in array)
//{
//console.log(a)
//}

//let array=[3,4,5,2,6,8,4,2]
//array[2]=40
//console.log(array)



//let array=[3,'chetu',{name:"ram",age:18},function(){console.log("hello world")}]
//console.log(array[10])

//
//let array=[
//{s1:"chetu",age:18,branch:{b1: 'Mech',b2: 'Civil'}},
//{s1:"chetana",age:24,branch:"js"},
//{s1:"jhanu",age:25,branch:"react"}
//]
//console.log(array[1])

//let product=[
//{id:1,name:"cake",price:50},
//{id:2,name:"bread",price:100},
//{id:3,name:"Apple",price:80},
//{id:4,name:"icecream",price:250},
//]
//console.log(product)


//let product=[
//{id:1,name:"cake",price:50},
//{id:2,name:"bread",price:100},
//{id:3,name:"Apple",price:80},
//{id:4,name:"icecream",price:250},
//]
//let sum=0;
//for(let i=0;i<product.length;i++)
//{
//sum=sum+product[i].price;
//}
//console.log("sum of products "+sum)


let product = [
  {id:1, name:"cake", price:50},
  {id:2, name:"bread", price:100},
  {id:3, name:"Apple", price:80},
  {id:4, name:"icecream", price:250},
];

let sum = 0;

for (let i = 0; i < product.length; i++) {
    sum = sum + product[i].price;
}

let avg = sum / product.length;

console.log("Average price of products " + avg);
