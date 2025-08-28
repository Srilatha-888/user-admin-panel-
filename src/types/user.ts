// Union & Literal Types
export type Role = "Admin" | "Editor" | "Viewer";

// Interface for User
export interface User {
  id: number;
  name: string;
  email: string;
  role: Role;
}

// Utility Types
export type PartialUser = Partial<User>;
export type RequiredUser = Required<User>;
export type UserPreview = Pick<User, "id" | "name">;

// Conditional Type Example
export type ApiResponse<T> = T extends User[] ? { data: T; total: number } : { data: T };
