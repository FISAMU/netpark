export class AdminEntity {
  constructor(
    public readonly id: number,
    public readonly email: string,
    public readonly password: string,
    public readonly nom: string,
    public readonly prenom: string,
    public readonly createdAt: Date,
  ) {}

  get fullName(): string {
    return `${this.prenom} ${this.nom.charAt(0)}.`;
  }

  get initials(): string {
    return `${this.prenom.charAt(0)}${this.nom.charAt(0)}`.toUpperCase();
  }
}
