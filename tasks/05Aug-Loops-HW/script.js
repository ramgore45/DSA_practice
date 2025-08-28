// 11111
// console.log('------------students------------');
// const students = [
//     {
//         name: "Alice",
//         age: 20,
//         grade: "A",
//         marks: 85,
//     },
//     {
//         name: "Bob",
//         age: 22,
//         grade: "B",
//         marks: 75,
//     },
//     {
//         name: "Charlie",
//         age: 21,
//         grade: "C",
//         marks: 65,
//     },
//     {
//         name: "Diana",
//         age: 23,
//         grade: "A",
//         marks: 90,
//     },
//     {
//         name: "Ethan",
//         age: 19,
//         grade: "B",
//         marks: 80,
//     }
// ]

// let maxStd = students[0]   // Default student object
// let max = maxStd.marks; // Initialize max with the first student's marks
// let minStd = students[0] // Default student object
// let min = minStd.marks; // Initialize min with the first student's marks
// let aGradeCount = 0;
// let bGradeCount = 0;
// let cGradeCount = 0;
// let stdArray80 = []; // Array to hold students with marks > 80
// let toalAge = 0; // Variable to hold total age
// let youngestStd = students[0]; // Default student object for youngest
// let oldestStd = students[0]; // Default student object for oldest

// for (let i=0; i < students.length; i++) {

//     toalAge += students[i].age; // Calculate total age

//     if (students[i].marks > max) { // Check for maximum marks
//         max = students[i].marks;
//         maxStd = students[i];
//     }

//     if (students[i].marks < min) { // Check for minimum marks
//         min = students[i].marks;
//         minStd = students[i];
//     }

//     if( students[i].marks > 80){ // Check for marks greater than 80
//         stdArray80.push(students[i]);
//     }

//     if( students[i].age < youngestStd.age) { // Find the youngest student
//         youngestStd = students[i];
//     }

//     if( students[i].age > oldestStd.age) { // Find the oldest student
//         oldestStd = students[i];
//     }

//     if( students[i].grade === "A") { // Count grade A students
//         aGradeCount++;
//     } else if( students[i].grade === "B") { // Count grade B students
//         bGradeCount++;
//     } else if( students[i].grade === "C") { // Count grade C students
//         cGradeCount++;
//     }
// }

// console.log("Student with highest marks:", maxStd, "with marks:", max);
// console.log("Student with lowest marks:", minStd, "with marks:", min);
// console.log("Number of students with grade A:", aGradeCount);
// console.log("Number of students with grade B:", bGradeCount);
// console.log("Number of students with grade C:", cGradeCount);
// console.log("Students with marks greater than 80:", stdArray80);
// console.log("Total age of students:", toalAge);
// console.log("Average age of students:", toalAge/students.length.toFixed(2)); // toFixed to show two decimal places
// console.log("Youngest student:", youngestStd);
// console.log("Oldest student:", oldestStd);


// 222222
// console.log('------------Employees------------');
// const employees = [
//     {
//         name: "John",
//         age: 30,
//         department: "HR",
//         salary: 50000,
//         city: "Delhi",
//     },
//     {
//         name: "Jane",
//         age: 25,
//         department: "Finance",
//         salary: 60000,
//         city: "Mumbai",
//     },
//     {
//         name: "Mike",
//         age: 35,
//         department: "IT",
//         salary: 70000,
//         city: "Bangalore",
//     },
//     {
//         name: "Sara",
//         age: 28,
//         department: "Marketing",
//         salary: 55000,
//         city: "Mumbai",
//     },
//     {
//         name: "Tom",
//         age: 40,
//         department: "Sales",
//         salary: 80000,
//         city: "Delhi",
//     },
//     {
//         name: "Lucy",
//         age: 32,
//         department: "IT",
//         salary: 72000,
//         city: "Bangalore",
//     }
// ];

// let maxEmp = employees[0]; // Default employee object
// let minEmp = employees[0]; // Default employee object
// let empIT = []; // Array to hold IT department employees
// let empMumbaiCount = 0; // Count of employees in Mumbai
// let empDelhiCount = 0; // Count of employees in Delhi
// let empBanCount = 0; // Count of employees in Bangalore
// let totalSalaryUnder30 = 0; // Total salary of employees under 30

// for (let i=0; i < employees.length; i++) {

//     if( employees[i].salary > maxEmp.salary) { // Check for maximum salary
//         maxEmp = employees[i];
//     }

//     if( employees[i].salary < minEmp.salary) { // Check for minimum salary
//         minEmp = employees[i];
//     }

//     if( employees[i].department === "IT") { // Collect IT department employees
//         empIT.push(employees[i]);
//     }

//     if( employees[i].city === "Mumbai") { // Count employees in Mumbai
//         empMumbaiCount++;
//     } else if( employees[i].city === "Delhi") { // Count employees in Delhi
//         empDelhiCount++;
//     } else if( employees[i].city === "Bangalore") { // Count employees in Bangalore
//         empBanCount++;
//     }

//     if( employees[i].age < 30) { // Calculate total salary of employees under 30
//         totalSalaryUnder30 += employees[i].salary;
//     }
// }

// console.log("Employee with highest salary:", maxEmp, "with salary:", maxEmp.salary);
// console.log("Employee with lowest salary:", minEmp, "with salary:", minEmp.salary);
// console.log("Employees in IT department:", empIT);
// console.log("Number of employees in Mumbai:", empMumbaiCount);
// console.log("Number of employees in Delhi:", empDelhiCount);
// console.log("Number of employees in Bangalore:", empBanCount);
// console.log("Total salary of employees under 30:", totalSalaryUnder30);
// console.log("Average salary of employees under 30:", (totalSalaryUnder30 / empMumbaiCount).toFixed(2)); // toFixed to show two decimal places


// 333333
console.log('------------Products------------');
const products = [
    {
        name: "Laptop",
        price: 80000,
        category: "Electronics",
        stock: 50,
        rating: 4.3
    },
    {
        name: "Smartphone",
        price: 30000,
        category: "Electronics",
        stock: 100,
        rating: 4.1
    },
    {
        name: "Washing Machine",
        price: 25000,
        category: "Home Appliances",
        stock: 30,
        rating: 4.0
    },
    {
        name: "Refrigerator",
        price: 40000,
        category: "Home Appliances",
        stock: 20,
        rating: 4.2
    },
    {
        name: "Television",
        price: 60000,
        category: "Electronics",
        stock: 40,
        rating: 4.5
    }
];

let maxProduct = products[0]; // Default product object
let minProduct = products[0]; // Default product object
let totalInventoyryValue = 0; // Total inventory value
let groupedByCategory = {}; // Object to hold products grouped by category
let highRatingProducts = []; // Array to hold products with rating > 4.2
let totalPrice = 0; // Total price of all products

for (let i = 0; i < products.length; i++) {

    totalInventoyryValue += products[i].price * products[i].stock; // Calculate total inventory value
    totalPrice += products[i].price; // Calculate total price of all products

    if (products[i].price > maxProduct.price) { // Check for maximum price
        maxProduct = products[i];
    }

    if (products[i].price < minProduct.price) { // Check for minimum price
        minProduct = products[i];
    }
    let category = products[i].category;
    if (!groupedByCategory[category]) { // Group products by category, 
        // [category] is the key && .category is the value remember the difference
        groupedByCategory[category] = {
            count: 0,
            products: []
        };
    }
    groupedByCategory[category].count++;
    groupedByCategory[category].products.push(products[i]);

    if (products[i].rating > 4.2) { // Collect products with rating > 4.2
        highRatingProducts.push(products[i]);
    }

}

console.log("Product with highest price:", maxProduct, "with price:", maxProduct.price);
console.log("Product with lowest price:", minProduct, "with price:", minProduct.price);
console.log("Total inventory value:", totalInventoyryValue);
console.log("Products grouped by category:", groupedByCategory);
console.log("Products with rating greater than 4.2:", highRatingProducts);
console.log("Average price of products:", (totalPrice / products.length).toFixed(2)); // toFixed to show two decimal places