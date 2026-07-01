const student = {
  name: "Ivan",
  age: 21,
  skills: ["js", "css"],
};

const { name, age } = student;
const {
  skills: [first, second],
} = student;

const printStudent = ({ name, age }) => {
  console.log("Student " + name + ", age " + age);
};

printStudent(student);

const sumAndMultiply = (...args) => {
  const factor = args[0];
  const sum = args.slice(1).reduce((acc, num) => acc + num, 0);
  return sum * factor;
};

console.log(sumAndMultiply(2, 2, 2, 2, 2, 2, 2));

const arrayFirst = [4, 5, 6];
const arraySecond = [1, 2];
const arrayThird = [9, 10];
const arrayFourth = [3];
const arrayFiveth = [7, 8];

const general = [
  ...arraySecond,
  ...arrayFourth,
  ...arrayFirst,
  ...arrayFiveth,
  ...arrayThird,
];
console.log(general);
