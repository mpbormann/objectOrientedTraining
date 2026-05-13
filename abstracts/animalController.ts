import { Animal } from "./animal";
import { Chicken } from "./chicken"
import { Eatable } from "./eatable";

const myChicken = new Chicken(2,10);
myChicken.sound();
myChicken.run();
myChicken.howDoITaste();

const animalChicken = new Chicken(3,11) as Animal;
animalChicken.run();
animalChicken.sound();

let eatableChicken = new Chicken(4,12) as Eatable;
eatableChicken.howDoITaste();

if (eatableChicken instanceof Chicken) {
  eatableChicken.run();
}

