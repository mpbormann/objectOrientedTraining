import { Car } from "./car";
import { User } from "./user";

export class LicensedCar extends Car {

    private _owner!: User;
    public speedLimit: number;
    private _speedTicket: number;

    constructor(brand: string, owner: User, speedLimit: number = 120) {
        super(brand);
        this.owner = owner;
        this.speedLimit = speedLimit;
        this._speedTicket = 0;
    }

    get owner() {
        return this._owner;
    }

    set owner(owner: User){
        this._owner = owner;
    }

    get speedTicket() {
        if(this.currentSpeed > this.speedLimit) {
            this._speedTicket += 300;
        }
        return this._speedTicket;
    }

}

