let sub1=Number(prompt("Enter marks for subject 1(out of 100):"));
let sub2=Number(prompt("Enter marks for subject 2(out of 100):"));
let sub3=Number(prompt("Enter marks for subject 3(out of 100):"));
let sub4=Number(prompt("Enter marks for subject 4(out of 100):"));
let sub5=Number(prompt("Enter marks for subject 5(out of 100):"));
let totalMarks=sub1+sub2+sub3+sub4+sub5;
let avg=(totalMarks)/5;
let grade="";
if(avg>=90){
    grade="A+";
} else if(avg>=80 && avg<90){
    grade="A";
}
else if(avg>=70  && avg<80){
    grade="B";
}   
else if(avg>=60  && avg<70){
    grade="C";
}
else if(avg>=50  && avg<60){
    grade="D";
}   
else if(avg<50){
    grade="E";
}          

alert("Total Marks: " + totalMarks + "\nAverage: " + avg + "\nGrade: " + grade);