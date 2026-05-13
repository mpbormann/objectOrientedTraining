const firstname: string  = "Alice";
const age:  number  = 30;
const active: boolean = true;

const names: string[] = ["Alice", "Bob", "Carol"];
const ages:  number[] = [30, 25, 28];

const first = names[0];

const aliceAge = ages[0];

names[1] = "Brian";

interface Person {
  name: string;
  age:  number;
}

const people: Person[] = [
  { name: "Alice", age: 30 },
  { name: "Bob",   age: 25 },
  { name: "Carol", age: 28 },
];

people.push({ name: "Brian", age: 22 });
