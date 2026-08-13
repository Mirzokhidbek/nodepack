//Module package Core
// setTimeout(function() {
//   console.log("Working");
// }, 5000);

// const fs = require("fs");
// const { networkInterfaces } = require("os");
// const data = fs.readFileSync("./input.txt", "utf8");
// console.log(data);
// console.log("********************");
// fs.writeFileSync("./input.txt", `${data} \n\t\t by Alidev`);
// const new_data = fs.readFileSync("./input.txt", "utf8");
// console.log(new_data);
//Module package External 

// const moment = require("moment");

// setInterval(() => {
//   const time = moment().format();
//   console.log(`hozirgi vaqt: ${time}`);
// }, 5000);

// const inquirer = require("inquirer");

// inquirer
//   .prompt([
//     {
//       type: "input",
//       name: "raqam",
//       message: "raqamni kiriting? "
//     }
//   ])
//   .then((answer) => {
//     console.log("man kiritgan raqam qiymati: ", answer.raqam);
//   })
//   .catch((err) => console.log(err));



// import Fastify from 'fastify';

// const app = Fastify({ logger: true });

// app.get('/ping', async () => ({ pong: 'it works!' }));

// await app.listen({ port: 3000 });

// import validator from 'validator';

// console.log(validator.isEmail('foo@bar.com')); // This will print true on your terminal

// import chalk from 'chalk';

// const log = console.log;

// // Combine styled and normal strings
// log(chalk.blue('Hello') + ' World' + chalk.red('!'));

// // Compose multiple styles using the chainable API
// log(chalk.blue.bgRed.bold('Hello world!'));

// // Pass in multiple arguments
// log(chalk.blue('Hello', 'World!', 'Foo', 'bar', 'biz', 'baz'));

// // Nest styles
// log(chalk.red('Hello', chalk.underline.bgBlue('world') + '!'));

// // Nest styles of the same type even (color, underline, background)
// log(chalk.green(
// 	'I am a green line ' +
// 	chalk.blue.underline.bold('with a blue substring') +
// 	' that becomes green again!'
// ));

// // ES2015 template literal
// log(`
// CPU: ${chalk.red('90%')}
// RAM: ${chalk.green('40%')}
// DISK: ${chalk.yellow('70%')}
// `);

// // Use RGB colors in terminal emulators that support it.
// log(chalk.rgb(123, 45, 67).underline('Underlined reddish color'));
// log(chalk.hex('#DEADED').bold('Bold gray!'));


 
// const calculate = require("./hisob.js");

// const natija = calculate.kopaytirish(80, 20);
// console.log("Natija", natija);
// console.log("***********");

// const natija2 = calculate.qoshish(70, 20);
// console.log("Natija", natija2);

//Module package File 

const Account = require("./account.js");

// Mana bu yerda static metodni chaqiramiz:
Account.TellMeAboutClass();
Account.TellMeTime();

const myAccount = new Account("Ali", 1000, "ACC12345");
myAccount.tellMeBalance();
myAccount.depositMoney(500000);
myAccount.withdrawMoney(200);
myAccount.giveMeDetails();
 