const fs = require('fs');

// data
const genders = ['M', 'F'];
const maleNames = ['Adam', 'Łukasz', 'Artur', 'Damian', 'Bartek', 'Radosław'];
const femaleNames = [
  'Ewa',
  'Katarzyna',
  'Barbara',
  'Ania',
  'Joanna',
  'Agata',
  'Julia',
];
const lastNames = ['Nowak', 'Kowalski', 'Bąbel', 'Karwan', 'Stopień'];

const people = [];

// functions
const randChoice = (arr) => arr[Math.floor(Math.random() * arr.length)];

for (let i = 0; i < 20; i++) {
  const gender = randChoice(genders);

  const phoneNumbers = Array.from(
    Math.floor(Math.random() * 900000000 + 100000000).toString(),
    Number,
  );

  const prettyPhoneNumbers = `${phoneNumbers.slice(0, 3).join('')}-${phoneNumbers.slice(3, 6).join('')}-${phoneNumbers.slice(6).join('')}`;

  const firstName =
    gender === 'M' ? randChoice(maleNames) : randChoice(femaleNames);

  const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];

  const age = Math.floor(Math.random() * (78 - 18 + 1) + 18).toString();

  const email = `${firstName.toLowerCase()}.${lastName.toLowerCase()}@gmail.com`;

  people.push({
    gender,
    firstName,
    lastName,
    age,
    prettyPhoneNumbers,
    email,
  });
}

const data = JSON.stringify(people, null, 2);

//use fs module
fs.writeFile('people.json', data, (err) => {
  if (err) {
    console.log('Something went wrong');
    throw err;
  }
  console.log('File has been successfully generated! Check people.json');
});
