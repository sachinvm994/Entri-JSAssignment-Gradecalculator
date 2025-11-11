// Grade Calculator
let mark1 = prompt("enter your mark");
console.log(mark1);
let mark2 = prompt("enter your mark");
console.log(mark2);
let mark3 = prompt("enter your mark");
console.log(mark3);
let mark4 = prompt("enter your mark");
console.log(mark4);
let mark5 = prompt("enter your mark");
console.log(mark5);

let totalMark = Number(mark1) + Number(mark2) + Number(mark3) + Number(mark4) + Number(mark5);
console.log(totalMark);
let average = totalMark / 5;
console.log(average);
let grade;
if(average>=90){
    grade = 'A+';
}
else if(average>=80){
    grade = 'A'; 
}
else if(average>=70){
    grade = 'B'; 
}
else if(average>=60){
    grade = 'C'; 
}
else if(average>=50){
    grade = 'D'; 
}
else{
    grade = 'F';
}
console.log("grade is", grade);
alert("Total Marks: " + totalMark + "\nAverage: " + average + "\nGrade: " + grade);