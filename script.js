// 1.
function checkNumber(number){
    if (number>0){
        console.log (number + " positive");
    } else if (number<0) { 
        console.log(number + " negative");
    } else {
        console.log(number + " zero");
    }

    if (number%2===0){
        console.log(number + " chetnoe");
    } else {
        console.log(number + " nechetnoe");
    }
}

checkNumber(10);
checkNumber(-7);
checkNumber(0);

// 2.

const numbers = [4, 8, 15, 16, 23, 42];

let sum=0;
for (let i=0; i<numbers.length;i++){
    sum+=numbers[i]
}

console.log("summa elementov massiva", sum)


let max=numbers[0]
for (let i=1;i<numbers.length;i++){
    if (numbers[i]>max){
        max=numbers[i]
    }
}

console.log("max chislo", max)

let ten=[]

for (let i=0;i<numbers.length;i++){
    if (numbers[i]>10) {ten.push(numbers[i]);}
}

console.log("elementi bolshe 10", ten)

// 3.

const students = [
    {name: "anya", grade: 5},
    {name: "bogdan", grade: 4},
    {name: "dasha", grade: 5},
    {name: "sasha", grade: 2},
    {name: "vlad", grade: 3}
]

const minGrade = 3

console.log("Ученики с оценкой выше " + minGrade + ":");
for (let i = 0; i < students.length; i++) {
    if (students[i].grade > minGrade) {
        console.log(students[i].name + " grade " + students[i].grade);
    }
}


let totalGrade = 0;
for (let i = 0; i < students.length; i++) {
    totalGrade = totalGrade + students[i].grade;
}
const averageGrade = totalGrade / students.length;

console.log("average grade", averageGrade.toFixed(2));



// 4.


const secretNumber = Math.floor(Math.random() * 10) + 1;

function guessNumber(userGuess) {
    if (userGuess === secretNumber) {
        console.log("Вы угадали число " + secretNumber);
    } else if (userGuess < secretNumber) {
        console.log("Загаданное число БОЛЬШЕ, чем " + userGuess);
    } else {
        console.log("Загаданное число МЕНЬШЕ, чем " + userGuess);
    }
}

guessNumber(5);
guessNumber(8);