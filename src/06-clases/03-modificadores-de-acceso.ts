import { print } from '../helpers/print';

class Avenger {
  public name: string;
  private realName: string;
  protected team: string;
  #secretBase: string;

  constructor(
    name: string,
    realName: string,
    team: string,
    secretBase: string
  ) {
    this.name = name;
    this.team = team;
    this.realName = realName;
    this.#secretBase = secretBase;
  }

  bio() {
    return `${this.name} (${this.team}) - ${this.realName} - ${
      this.#secretBase
    }`;
  }
}

const blackWidow = new Avenger(
  'Black Widow',
  'Nataha Romanoff',
  'Avengers',
  'Rusia'
);

print(blackWidow);
print(blackWidow.bio());

// print(blackWidow.#secretBase);
// print(blackWidow.realName);
