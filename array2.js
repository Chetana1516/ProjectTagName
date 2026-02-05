
//array disStructing this is used only in js a variable is storted in an array only we skip the variable by ,

//let array=[2,4,3,5,7,8,1]
//let [a,b,c,,e,,g]=array
//console.log(a,b,c,e,g)

//...means assising value at a time

//let array=[2,4,3,5,7,8,1]
//let [a,...b]=array
//console.log("a is = "+a,"b is = "+b)

let a="bangalore is a silicon city".split(' ')
console.log(a)
let [b,c,...d]=a
console.log(b,c,d)

