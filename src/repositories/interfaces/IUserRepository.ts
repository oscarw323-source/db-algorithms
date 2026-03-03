import { UserType, DbId } from "../../types";

export interface IUserRepository {
  createUser(user: UserType<DbId>): Promise<UserType<DbId>>;
  findUserById(id: DbId): Promise<UserType<DbId> | null>;
  findByEmail(email: string): Promise<UserType<DbId> | null>;
  findByUserName(userName: string): Promise<UserType<DbId> | null>;
  getAllUsers(): Promise<UserType<DbId>[]>;
  deleteAll(): Promise<void>;
}
