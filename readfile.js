const fs = require('fs');

const data = fs.readFileSync('Question.text' , 'utf8');

console.log(data);