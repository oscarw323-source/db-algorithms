import { db } from "../../db/mongo";
import { UserType, DbId } from "../../types";
import { IUserRepository } from "../interfaces/IUserRepository";
import { ObjectId } from "mongodb";

const usersCollection = db.collection<UserType<ObjectId>>("users");

export const userRepository: IUserRepository = {
  async createUser(newUser: UserType<DbId>): Promise<UserType<DbId>> {
    if (!(newUser._id instanceof ObjectId))
      throw new Error("Invalid ID type for MongoDB");
    await usersCollection.insertOne(newUser as UserType<ObjectId>);
    return newUser;
  },

  async findUserById(id: DbId): Promise<UserType<DbId> | null> {
    if (!(id instanceof ObjectId)) return null;
    return usersCollection.findOne({ _id: id });
  },

  async findByEmail(email: string): Promise<UserType<DbId> | null> {
    return usersCollection.findOne({ email });
  },

  async findByUserName(userName: string): Promise<UserType<DbId> | null> {
    return usersCollection.findOne({ userName });
  },

  async getAllUsers(): Promise<UserType<DbId>[]> {
    return usersCollection.find().sort({ createdAt: -1 }).toArray();
  },

  async deleteAll(): Promise<void> {
    await usersCollection.deleteMany({});
  },
};
