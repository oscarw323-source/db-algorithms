import { ObjectId } from "mongodb";

export type UserType<TId = ObjectId> = {
  _id: TId;
  userName: string;
  email: string;
  age: number;
  city: string;
  createdAt: Date;
};

export type DbId = ObjectId | number;

export type UserRow = {
  id: number;
  user_name: string;
  email: string;
  age: number;
  city: string;
  created_at: Date;
};
