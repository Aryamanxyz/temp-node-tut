
//every file is a module
//module=encapsulated code(only share minimum)
//a module is a file or block of code that does a specific task and can be exported amd reused in other file
const names=require('./names.js');
const sayHi=require('./utils.js');





sayHi(`suzen`)
sayHi(names.john)
sayHi(names.peter)