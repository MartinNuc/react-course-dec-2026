

var X

let a: number = 'ahoj';
const nazevPromenne: number = 6;  // <-------------
// b = 7; // X
a = 6;
a = 7;

class Dog {
    bark() {
        console.log('haf haf')
    }
}

const rex = new Dog();
rex.bark();
const laica: Dog = new Dog();
laica.bark();



// number
// string
// boolean
// null
// undefined
// object
   // []
   // Dog

const pole = [];

console.log(typeof pole) // object






const jmeno = 'Martin'
const jmenoVelkymPismem = jmeno.toUpperCase();










a = 5;  // number
a = 'ahoj'; // string
a = true; // boolean
a = 0; // number
a = null; // null
a = undefined; // undefined
a = [] // object
a = {} // object
a = new Date() // object



function hello(name: string): string {
    console.log('Hello 1' + name);
    console.log('Hello 2' + name);

    return 'Hello' + name;
}

let vysledek = hello('Martin'); // HelloMartin
vysledek = hello('Jaroslav'); // HelloJaroslav
vysledek = hello('Alexandra'); // HelloAlexandra


const pole: number[] = [1, 2, 3, 4, 5];
console.log(pole[0]) // 1
console.log(pole[2]) // 3

const [prvni, druhy, treti] = pole;

pole.push(6); // [1, 2, 3, 4, 5, 6]



const pole: number[] = [1, 2, 3, 4, 5];
const polePoFilter = pole.filter(predicate); // [4, 5]


function predicate(item: number): boolean {
    return item > 3; // true nebo false
}

function predicate(item: number): number {
    return 3;
}





const pole: number[] = [1, 2, 3, 4, 5];
const novyPole = pole.map(increaseByOne) // [2, 3, 4, 5, 6]
console.log(novyPole[0]) // 2


function increaseByOne(item: number) {
    return item + 1;
}












const novyPole = pole.map((item: number) => item + 1) // [2, 3, 4, 5, 6]



function increaseByOne(item: number) {
    return item + 1;
}












const vsichniUzivatele = [user1, user2];

vsichniUzivatele.map(convertToHtml)

function convertToHtml(user: User) {
    return <tr>{user.firstName}</tr>
}

const convertToHtml = function(user: User) {
    return <tr>{user.firstName}</tr>
}

const convertToHtml = (user: User) => {
    return <tr>{user.firstName}</tr>
}

const convertToHtml = (user: User) => <tr>{user.firstName}</tr>


const fn = () => {}
fn()

convertToHtml()
















const obj = {
    klic: 'hodnota',
    klic2: 5,
};







type Obcan = {
    firstName: string;
    surName: string;
    age: number;
}


const obcan1: Obcan = {
    firstName: 'Martin',
    surName: 'Nuc',
    age: 40,
}
 
const obcan2: Obcan = {
    firstName: 'Karel',
    surName: 'Nova',
    age: 30,
}

const { firstName, age } = obcan1;

function ahoj({ firstName }: Obcan) {
    console.log('Ahoj ', firstName);
}

ahoj(obcan2);










obcan2.age = obcan2.age + 1; // 301




type Address = {
    street: string;
    city: string;
    zipCode: string;
}

type User = {
    login: string;
    email: string;
    address: Address;
}



const user1 = {
    login: 'karel',
    email: 'karel@google.com',
    address: {
        street: 'Vitezne namesti 1'
        city: 'Praha 6'
        zipCode: '160 00'
    }
}
const user2 = {
    login: 'lukas',
    email: 'lukas@google.com'
}

const vsichniUzivatele = [user1, user2];
const jenGoogleUzivatele = vsichniUzivatele.filter(predicate)

function predicate(user: User): boolean {
    return user.email.includes('gmail.com');
}


const rows = query('SELECT login,email FROM users LIMIT 10')




console.log(obcan.firstName) // Martin









// () => {}