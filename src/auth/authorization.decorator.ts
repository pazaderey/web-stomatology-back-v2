import { SetMetadata } from "@nestjs/common";
import { AuthRole } from "./roles.enum";

export const ROLES_KEY = "authorization:roles";
export const Authorization = (...roles: AuthRole[]) =>
    SetMetadata(ROLES_KEY, roles);
