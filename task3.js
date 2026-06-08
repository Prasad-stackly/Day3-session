let basicsalary = 25000;
let hra = 5000;
let bonus = basicsalary * 0.10;
let totalsalary = basicsalary + hra + bonus;
let tax = totalsalary * 0.05;
let finalsalary = totalsalary - tax;

console.log("Basic salary :",basicsalary);
console.log("HRA :",hra);
console.log("BONUS :",bonus);
console.log("TAX :",tax);
console.log("TOTAL SALARY :",finalsalary);



let marks = 70;

if (marks >=90){
    console.log("Grade A+");
}else if (marks >=80){
    console.log("Grade A");
}else if (marks >=70){
    console.log("Grade B");
}else if (marks >=60){
    console.log("Grade C");
}else {
    console.log( "FAIL"); 
}

let username = "adim";
let password = "4567";

if (username || "admin") {
if (password || "4567") {
        console.log("Login Sucess");
    } else {
        console.log("Invilid password");  
    } 
} else {
    console.log("Invilid username");  
}


let  Totalbalance = 8000;
let withdrawamount = 2500;

if (withdrawamount > Totalbalance){
    console.log("Insufficent balance"); 
} else {
    Totalbalance -=withdrawamount;
    console.log("withdraw sucess");
}


let purchase = 15000;
let discount = 3000;
let finalamount = purchase - discount;

if (purchase >= 10000){
    discount = purchase * 0.20;
} else if (purchase >= 8000){
    discount = purchase * 0.10;
} else if (purchase >= 25000){
    discount = purchase * 0.05;
} else {
    console.log( "No discount");
    
}

console.log("Original amount :",purchase);
console.log("Discount amount :",discount);
console.log("Final amount :",finalamount);

let helmet = "no";
let licence = "yes";
let bothmissing = "no";


if (helmet == "no" && licence == "no"){
   console.log(" Fine = ₹3000");
} else if (helmet = "no"){
    console.log("Fine = ₹1000");
} else if (licence = "no"){
    console.log("Fine =  ₹2000");
} else {
    console.log(" NO Fine");  
}



let attendance = ["p", "a", "p", "p", "p", "a", "p", "p", ];
let present = 0;
let absent = 0;

for ( let i = 0; i < attendance.length; i++){
    if (attendance[i] == "a"){
        absent++;
    } else  {
        present++;
    }
}

console.log("present days :",present);
console.log("absent days :",absent);



let product = {
    productName: "Laptop",
    price: 45000,
    stock: 20
};

for (let key in product) {
    console.log(key + " : " + product[key]);
}


let distance = 12;
let fare = 0;

if (distance <= 5) {
    fare = distance * 20;
} else if (distance <= 10) {
    fare = (5 * 20) + ((distance - 5) * 15);
} else {
    fare = (5 * 20) + (5 * 15) + ((distance - 10) * 10);
}

console.log("Total Fare : ₹" + fare);




let employees = [
    { id: 1, name: "Rahul", salary: 25000 },
    { id: 2, name: "Kiran", salary: 30000 },
    { id: 3, name: "Navi", salary: 40000 }
];

// Print all employees
console.log("Employees:");
employees.forEach(emp => console.log(emp));

// Highest Salary
let highest = employees[0];
let lowest = employees[0];
let totalSalary = 0;

for (let emp of employees) {
    if (emp.salary > highest.salary) {
        highest = emp;
    }

    if (emp.salary < lowest.salary) {
        lowest = emp;
    }

    totalSalary += emp.salary;
}

console.log("Highest Salary Employee :", highest);
console.log("Lowest Salary Employee :", lowest);
console.log("Total Employees :", employees.length);
console.log("Total Salary Expenditure :", totalSalary);