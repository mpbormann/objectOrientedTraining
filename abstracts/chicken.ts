import{ Animal } from './animal';
import { Eatable } from './eatable';

export class Chicken extends Animal implements Eatable {

    public eggsLayed: number

    constructor(speed: number, eggsLayed: number) {
        super(speed);
        this.eggsLayed = eggsLayed;
    }
    
    howDoITaste() {
        console.log('I taske like chicken.');
    }

    sound():any {
        console.log('bogbogbogbog');
    }

    override run() {
        console.log('The chicken does not like to run since it can fly.');
    }


}