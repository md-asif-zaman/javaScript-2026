
//* Ternary Operator
// const age = 11;
// const text = (age >=18) ? "Adult": "Baby";

//* Switch
// const salary =  30000;

// switch (true){
//     case (salary <= 20000):
//         console.log(`Lower income person. Salary is: ${salary}`);
//         break;
//     case(salary >=20001 && salary<=40000):
//         console.log(`Medium income person. salary is: ${salary}`);
//         break;
//     default:
//         console.log(`Higher income person. salary is: ${salary}`);
// }

const day = (new Date().getDay());

switch(day){
    case 0: 
        console.log("Sunday");
        break;
    case 1: 
        console.log("Monday");
        break;
    case 2: 
        console.log("Tuesday");
        break;
    case 3: 
        console.log("Wednesday");
        break;
    case 4: 
        console.log("Thursday");
        break;
    case 5: 
        console.log("Friday");
        break;
    default: 
        console.log("Saturday");
    
}