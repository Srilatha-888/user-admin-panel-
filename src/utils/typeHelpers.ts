// Example of conditional & mapped types

// If T is string return true, else false
export type IsString<T> = T extends string ? true : false;

// Make all properties optional except ID
export type OptionalExceptId<T extends { id: any }> = {
  [K in keyof T as K extends "id" ? K : never]: T[K];
} & Partial<T>;
