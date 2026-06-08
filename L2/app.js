"use strict";
//const person: {
//firstName: string
//age: number;
//xyz: {
//    address: string;
//};
//skills: string[];
//} = {
//firstName: "Lakshya",
//    age: 22,
//        xyz: {
//    address: "delhi"
//},
//skills: ["react", "angular", "vue"]
//};
//};
//  skills: string[];
//} = {
//firstName: "Lakshya",
//    age: 22,
//        xyz: {
//    address: "delhi"
//},
skills: ["react", "angular", "vue"];
//};
//array
// let favLanguage1: string[];
// favLanguage1 = ["hindi", "english"];
// let favLanguage2: any[];
// favLanguage2 = ["hindi", "english", 21, true];
// console.log(person);
//tuple
// 
// const person: {
// name: string;
// age: number;
// skills: string[];
// } = {
// name: "Lakshya",
// age: 22,
// skills: ["node", "python"]
// }
// 
//enum
var Role;
(function (Role) {
    Role[Role["Admin"] = 0] = "Admin";
    Role[Role["Author"] = 1] = "Author";
    Role[Role["User"] = 2] = "User";
})(Role || (Role = {}));
const person = {
    name: "lakshya",
    age: 22,
    skills: ["react", "python"],
    role: Role.Admin
};
if (person.role === Role.Author) {
    console.log("Author is allowed to access the content");
}
else if (person.role === Role.Admin) {
    console.log("Admin is allowed to access the content");
}
else if (person.role === Role.User) {
    console.log("User is allowed to access the content");
}
