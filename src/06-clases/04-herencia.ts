import { print } from '../helpers/print';

class Avenger {
  constructor(public name: string, public realName: string) {
    print('Constructor de Avenger llamado');
  }

  protected getFullName() {
    return `${this.name} - ${this.realName}`;
  }
}

class Xmen extends Avenger {
  constructor(name: string, realName: string, public isMutant: boolean) {
    super(name, realName);
    print('Constructor de Xmen llamado');
  }

  getFullNameFromXmen() {
    return `${super.getFullName()} - Mutante: ${ this.isMutant ? 'si': 'no' } `;
  }
}

const wolverine = new Xmen('Wolverine', 'Logan', true);

print(wolverine);
print(wolverine.getFullNameFromXmen());
