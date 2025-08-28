//📝 1. JSON Key-Value CRUD Practice
let student = {
    name: "Ravi",
    age: 20,
    course: "BSc"
};

student.college = "Delhi University";
student.age = 21;
delete student.course;
console.log('student: ', student); // { name: 'Ravi', age: 21, college: 'Delhi University' }

// 📝 2. Object Destructuring with Default Value
const settings = {
    theme: "dark",
    fontSize: 16
};
let size = 20;
const { theme, fontSize= size, language = "English" } = settings;
console.log('theme:', theme); //dark
console.log('fontSize:', fontSize); //16
console.log('language:', language); //English

// 📝 3. Rename Keys While Destructuring
const user = {
    username: "ravi123",
    email: "ravi@example.com"
};
  
const {username: uname, email: mail} = user;
// console.log('uname:', username); //Uncaught ReferenceError: username is not defined
console.log('uname:', uname); //ravi123
console.log('mail:', mail); //ravi@example.com

