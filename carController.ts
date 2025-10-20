import { Car } from "./car";
import { User } from "./user";
import { LicensedCar } from "./licensedCar";

//car
// const myCar = new Car("Tesla",20);
// myCar.accelerate(50); // Tesla is now going at 50 km/h
// myCar.accelerate(100);
// changeSpeed(myCar);
// console.log(myCar.currentSpeed); // 50
// console.log(myCar.brand);

// function changeSpeed(car: Car) {
//     car.accelerate(200);
// }


//user
//const user = new User("marco@example.com");
//console.log(`User email:${user.email}`);
//user.email = "invalid"; // Throws an error

//licensedCar
const myUser = new User("marco@example.com");
const myCar = new LicensedCar('Toyota', myUser);
myCar.accelerate(130);
console.log(`What do I have to pay: ${myCar.speedTicket} Euros`);