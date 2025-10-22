const math  = require('./math');

const result = math.sum(10,2);

console.log("The Sum of Two Number is :", result);


const fs = require('node:fs');

fs.rename('oldFile.txt', 'newFile.txt', (err) => {
    if (err) throw err;
    console.log("rename Completed");
})
