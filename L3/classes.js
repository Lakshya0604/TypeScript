class Department {
    name;
    constructor(n) {
        this.name = n;
    }
    describe() {
        console.log("Department: ", this.name);
    }
}
const accounting = new Department("Accounting");
accounting.describe();
const accountingCopy = { name: "Accounting2", describe: accounting.describe };
accountingCopy.describe(); // Error: 'this' is of type 'void'
export {};
//# sourceMappingURL=classes.js.map