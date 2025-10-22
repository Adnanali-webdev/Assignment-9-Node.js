
const os = require('os');

const totalMemory = (os.totalmem() / (1024 ** 3)).toFixed(2);
const freeMemory = (os.freemem() / (1024 ** 3)).toFixed(2);

console.log("Totol Memory in GB : ", totalMemory, "\n Free Memory in GB : ", freeMemory);