// 1.
let nickname ='ごっしー';
let age=28;
let greet='私のニックネームは'+nickname+'です。年齢は'+age+'歳です。';

console.log(greet);

// 2.
let languages=[]
languages[0]='JavaScript';
languages[1]='PHP';
languages[2]='Ruby';
languages[3]='Python';
languages[4]='Go';

let languagesText=`好きな言語は${languages[0]}です。次は${languages[3]}を勉強してみたいです。`;
console.log(languagesText);

// 3.
let user = {
  name: 'John',
  age: 26,
  bloodType: 'A',
  favorite: 'card',
};
console.log(user.age);

// 4.
let playerList = [
  {
    name: 'John',
    age: 26,
    favorites: ['Card Game', 'Basket Ball', 'Programming'],
  },
  {
    name: 'Bob',
    age: 33,
    favorites: ['Tinder', 'The Legend of Zelda'],
  },
  {
    name: 'Michael',
    age: 22,
    favorites: ['Football', 'Smash Bros.'],
  }
];
playerList.forEach(playerList=>{
  if (playerList.favorites.includes('The Legend of Zelda')) {
    console.log('The Legend of Zelda');
  }
});
// 5.
let totalage=0;
for(let i=0;i<playerList.length;i++){
  totalage+=playerList[i].age;
}
let averageage=totalage/playerList.length;

console.log(averageage);

// 6.
function sayHello(){
  console.log('Hello');
}
 sayHello();

 const sayWorld=function(){
  console.log('World')
}
sayWorld();

// 7.
user.birthday='2000-9-27';
user.sayHello=function(){
  console.log('Hello!');
}
console.log(user.birthday);
user.sayHello();

// 8.
let calc={};
calc.add=function(x,y){
  console.log(x+y);
}
calc.add(3,4);

calc.subtract = function(x, y) {
    console.log(x - y);
};
calc.subtract(15, 5);

calc.multiply = function(x, y) {
    console.log(x * y);
};
calc.multiply(7, 7); 

calc.divide = function(x, y) {
    console.log(x / y);
};
calc.divide(25, 5); 

// 9.
function remainder(x, y) {
    return x % y;
}
let result = remainder(5, 3);
console.log("5 を 3 で割った余りは " + result + " です。");

// 10.
// 変数xは関数fooの中でのみ有効なスコープに存在している
// そのため、関数の外から参照することができない

// 応用問題
// 1.
console.log(Math.floor(Math.random() * 10));

// 2-1.
setTimeout(function(){
  console.log('Hello World!');
},
3000);

// 2-2.
function printName(firstName, formatter) {
  console.log(formatter(firstName));
}
const addIntro = (name) => '私の名前は' + name + 'です。';
printName('加賀谷',addIntro);

// 3.
let num=0;

if(num>0){
  console.log("num is greater than 0");
}else if(num<0){
  console.log("num is less than 0");
}else{
  console.log("num is 0");
}

//4.
let numbers=[];

for(let i=0; i<100; i++){
  numbers.push(i);
}

console.log(numbers);

// 5.
let mixed = [4, '2', 5, '8', '9', 0, 1];
for (let value of mixed) {
  if (typeof value === "number") {
    if (value % 2 === 0) {
      console.log("even");
    } else {
      console.log("odd");
    }
  } else {
    console.log("not number");
  }
}
