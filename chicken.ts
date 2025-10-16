import{ Animal } from './animal';

export class Chicken extends Animal {

    public eggsLayed: number

    constructor(speed: number, eggsLayed: number) {
        super(speed);
        this.eggsLayed = eggsLayed;
    }

    sound():any {
        console.log('bogbogbogbog');
    }

    override run() {
        console.log('The chicken does not like to run since it can fly.');
    }


}