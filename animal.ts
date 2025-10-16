export abstract class Animal {

    private _speed!: number;

    constructor(speed: number){
        this.speed = speed;
    }

    get speed() {
        return this._speed;
    }

    set speed(speed: number) {
        this._speed = speed;
    }

    run() {
        console.log(`The animal is running at ${this.speed}`)
    }

    abstract sound() :any;

}