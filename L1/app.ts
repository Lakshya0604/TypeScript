
function add(number1: number, number2: number, printResult: boolean, someText: string) {

    if (printResult) {
        console.log(`${someText} ${number1 + number2}`);
    } else {
        return number1 + number2;
    }
}
const number1 = 12;
const number2 = 18;
const printResult = true;
const someText = "sum of two numbers is :===";
add(number1, number2, printResult, someText);

