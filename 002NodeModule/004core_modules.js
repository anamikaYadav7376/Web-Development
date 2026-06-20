import os from 'node:os';

const os = require('os');
console.log('cpu specifications',os.cpus());

console.log('CPU Architecture:', os.arch());
console.log('System Uptime:', os.uptime() / 3600, 'hours');
console.log('Network Interfaces:', os.networkInterfaces());

//  core module ( build in Node.js ) = http, os, fs, path, and JSON



// const os= require("os");
// console.log(os);
// console.log(os.cpus());
    
// const vikas=require('os');
// console.log(vikas.cpus());

// const os = require('os');
// console.log('cpu specifications',os.cpus());

// console.log('CPU Architecture:', os.arch());
// console.log('System Uptime:', os.uptime() / 3600, 'hours');
// console.log('Network Interfaces:', os.networkInterfaces());




const path = require('path');

const filePath = '\Desktop\BackEnd\pure_js_server_learning\commonjs';

console.log('File Name:', path.basename(filePath));
console.log('Directory:', path.dirname(filePath));
console.log('Extension:', path.extname(filePath));
console.log('Normalized Path:', path.normalize(filePath));
console.log('Parsed Path:', path.parse(filePath));
