//let num = 42 // number
//let firstName = 'Rina' // переменная // string
//firstName = 'Catherina'
//const isProgrammer = true // нельзя изменить контейнер // boolean
// isProgrammer = false // error because of const

/* Can Do (как можно называть переменные)
let $ = 'test'
let $num = 42
let num$ = 42
let _ = 49
let _num = 12
let num_ = 12
let first_name = 'Yan' // так почему-то плохо называть переменные
let myNum = 34 // так good
let num42 = 10
 */

/* Restricted (запрещенные названия переменных)
let 42num= '11' // нельзя начинать с цифр
let my-num = 1 // через дефис нельзя
let const = 1  // любые слова, которые являются служебными в js (false, true, let и т.д.)
*/

//alert(firstName) // не очень удобен, т.к. блокирует весь сайт, пока не нажмешь "Ок"
//console.log('Test:',firstName, num, isProgrammer) // значение можно посмотреть в консоли разработчика в браузере через ф12

/* Операторы не меняющие само значение переменной
console.log(num + 10)
console.log(num - 10)
console.log(num * 10)
console.log(num / 10)
console.log(num)
*/

/* Изменение переменной
let num2 = num + 10
console.log(num, num2)
num = num2 - num
num2 = num2 + 1
console.log(num, num2)


//let num3 = (num + 10 * 2) / (5 - 1)
//console.log(num3)

*/

/* Соединяем строки
const fullName = firstName + ' Chestnykh'
const fullName = firstName + ' ' + 'Chestnykh'
console.log(fullName) */

const resultElement = document.getElementById('result')
const input1 = document.getElementById('input1')
const input2 =document.getElementById('input2')
const submitBtn = document.getElementById('submit')
const plusBtn = document.getElementById('plus')
const minusBtn = document.getElementById('minus')
let action = '+'

//console.log(input1.value)
// console.log(resultElement.textContent)
// resultElement.textContent = (42-2)

// console.log(typeof sum) // typeof - узнать тип переменной

plusBtn.onclick = function () {
    action = '+'
}
minusBtn.onclick = function () {
    action = '-'
}

function printResult(result) {
    if (result<0) {
        resultElement.style.color = 'red'
    } else {
        resultElement.style.color = 'green'
    }
    resultElement.textContent = result
}

function computeNumbersWithAction (inp1, inp2, actionSymbol) {
    const num1 = Number(inp1.value)
    const num2 = Number(inp2.value)
    // if (actionSymbol == '+') {
    //     return num1 + num2
    // } else if (actionSymbol == '-') {
    //     return num1 - num2
    // }
    return actionSymbol == '+' ? num1 + num2 : num1 - num2
}

submitBtn.onclick = function () {
    const result = computeNumbersWithAction (input1, input2, action)
    printResult(result)
    //console.log('Hello Click!')
    // if (action == '+' ) {
    // const sum = Number(input1.value) + Number(input2.value)
    // printResult(sum)
    // } else if (action == '-' ) {
    // const sum = Number(input1.value) - Number(input2.value)
    // printResult(sum)
    }


    
