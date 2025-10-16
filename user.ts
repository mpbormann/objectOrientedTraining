export class User {
    private _email!: string;

    constructor(email: string) {
        this.email = email; // calls setter
    }

    get email(): string {
        return this._email;
    }

    set email(value: string) {
        if (!value.includes("@")) {
            throw new Error("Invalid email address");
        }
        this._email = value;
    }
}


