"use strict";
//type guard
function add(a, b) {
    //add type guard 
    if (typeof a === "string" || typeof b === "string") {
        return a.toString() + b.toString();
    }
    return a + b;
}
console.log(add(1, 2)); // 3
console.log(add("Lakshya", "yadav")); // 3
const emp1 = {
    name: "Lakshya",
    privileges: ["create-server"],
    startDate: new Date()
};
function printEmployeeInformation(emp) {
    console.log("Name: " + emp.name);
    // if (typeof emp === "object" && "privileges" in emp) {  //type guard for object and property
    //     console.log("Privileges: " + emp.privileges);
    // } if (typeof emp === "object" && "startDate" in emp) {
    //     console.log("Start Date: " + emp.startDate);
    // }
    if ('privileges' in emp) {
        console.log(emp.privileges);
    }
    if ('startDate' in emp) {
        console.log(emp.startDate);
    }
}
printEmployeeInformation(emp1);
printEmployeeInformation({ name: "komal", startDate: new Date() });
//type guard in class
class Car {
    drive() {
        console.log("driving...");
    }
}
class Truck {
    drive() {
        console.log("driving a truck...");
    }
    loadCargo(amount) {
        console.log("Loading cargo....", amount);
    }
}
const v1 = new Car();
const v2 = new Truck();
function useVehical(vehical) {
    vehical.drive();
    //vehical.loadCargo(500);
    if ('loadCargo' in vehical) {
        vehical.loadCargo(500);
    }
    if (vehical instanceof Truck) {
        vehical.loadCargo(200);
    }
}
useVehical(v1);
useVehical(v2);
//type casting 
const userInput = document.getElementById('user-input');
userInput.value = 'hiii its me';
//generic
const fruits = ['apple', 'banana', 'orange'];
fruits.push('grape');
console.log(fruits);
