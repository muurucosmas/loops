/*let myArray = ['a','b','c','d','e','f','g']
  console.log(myArray)

let i = 0;
while(i <= myArray.length-1){

  console.log( myArray[i].toUpperCase())//looping through to make all letters upper case
    console.log(i++)

}

let numbers = [10,21,30,43,42,51,36,30,84,61]
console.log(numbers.length)
let i = numbers.length-1
while(i>=0){
  console.log(numbers[i]* [i])
 console.log(i--) 
}*/

let students = [
  { name: "John", marks: 78 },
  { name: "Mary", marks: 85 },
  { name: "Alex", marks: 67 },
  { name: "Sarah", marks: 92 },
  { name: "David", marks: 50 },
  { name: "Lina", marks: 88 }
];
let totalMarks =0
let i = 0
while(i < students.length){
  totalMarks += students[i].marks;
  let average =totalMarks/students.length
  let grade;
  if( students[i].marks >= 90)console.log(grade =`${students.name} you have an A`);
  else if(students[i].marks >= 80) console.log(grade =`${students[i].name} you have an B`);
  else if(students[i].marks >= 70) console.log(grade =`${students[i].name} you have an C`);
  else if(students[i].marks >= 60) console.log(grade =`${students[i].name} you have an B`);
  else console.log(`${students[i].name} you got F  YOUR ARE A FAILURE `);
  
  i++
}
  



