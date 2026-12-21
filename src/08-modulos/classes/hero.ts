import powers, { type Power } from '../data/powers';

export class Hero {
  constructor(
    public name: string,
    public powerId: number,
    public age: number
  ) {}

  get power(): Power | undefined {
    return powers.find((power) => power.id === this.powerId);
  }
}
