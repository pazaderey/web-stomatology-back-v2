export class UpdateUserDto {
    name?: string;
    sex?: "m" | "f";
    email?: string;
    phone?: string;
    login: string;
    password: string;
}
