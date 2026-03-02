const person={
    name:'Kaji',
    fruit:'Mango',
    dish:'Ramen',
    friends:['Ajij','Lajij','Pajeet'],
    isRich:false,
    money:20000
}
console.log(person);
const personJSON=JSON.stringify(person);
console.log(personJSON);
const parseJSON=JSON.parse(personJSON);
console.log(parseJSON);
//JSON-> JS object with notation like (proti ta key name and value 1ta notation thake)but  (number and boolean value (true/false,23) notation thake na kron eta already ekta dataType jekane (double quotes " ") lage na)
