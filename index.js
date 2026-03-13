//task 1
const nameperson = "Naveen"
console.log(nameperson)

//task 2

console.log(typeof("JavaScript"))

//task 3

const age = 25
console.log(typeof(age))

//task 4

const isStudent = true
console.log(typeof(isStudent))

//task 5

let salary;

console.log(salary)


//task 6

const array1 = ['Apple', 'Java', 'Pineapple', 'Watermelon', 'Banana']

console.log(array1)

//task 7 

console.log(array1[0])

//task 8
console.log(array1[2]);

//task 9

console.log(array1[array1.length-1])

//task 10

const array2 = [10,20,30,40,50]

console.log(array2[1])
console.log(array2[3])


//task 11

const person = {
    name : 'vinay',
    age : 25,
    city : 'Tirupati',
    skills : ["HTML","CSS","JS"]

}

//task 12

console.log(person.name);

//task 13

console.log(person.skills[1])

//task 14

const car = {
    brand : 'Audi',
    model : 'Q8',
    price : 8904598
}

console.log(car.brand)

//task 15 

const fruitdetails = {
    red:["apple","cherry"],
    yellow:["banana","mango"],
    green:["kiwi","grapes"]
}

console.log(fruitdetails.yellow[0])

//task 16

let a = 8
let b = 4

console.log(a + b) //12

//task 17

console.log(a - b) //4

//task 18

console.log(a * b) //32

//task 19

console.log(a / b) //2

//task 20

console.log(a % b) // 0

//task 21

console.log(3 ** 2) //9

//task 22

console.log(2 ** 4) //16

//task 23

let num1 = 5
num1++

console.log(num1) //6

//task 24 
let num2 = 10

num2--

console.log(num2) //9

//task 25

let x = 6
let y = x++

console.log(x) //6
console.log(y) //7

//task 26

let a1 = 4
let b1 = ++a

console.log(a1) //4
console.log(b1) //9

//task 27

let value = 5

value+=5
console.log(value) //10

//task 28

let value1 = 20

value1-=3
console.log(value1) //17

//task 29

let value3 = 6

value3*=3
console.log(value3) //18

//task 30

let value4 = 20

value4%=3

console.log(value4) //2


//task 31

console.log(10 == '10') //true

//task 32

console.log(10 === '10') //false

//task 33

console.log(15 > 20) //false

//task 34

console.log(5 <= 5) //true

//task 35

console.log(10 > 5 && 5 > 2) //true

//task 36

console.log(10 < 5 || 8 > 2) //true

//task 37

console.log(!(5 === "5")) //true

//task 38

let age1 = 20

age > 18 ? console.log('Adult') : console.log('Minor');


//task 39
let password = 1

password == true ? console.log('Login success') : console.log('Wrong password');
;

//task 40 

let firstName = "Spider"
let lastName = "Man"

console.log(firstName + lastName)

console.log(`my first name is ${firstName} and secound name is ${lastName}`)