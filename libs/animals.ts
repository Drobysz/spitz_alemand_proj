import dogs from "@/json/dogs.json";
import puppies from "@/json/puppies.json";
import type { Dog, Puppy } from "@/types/Dogs";

export type Pet = Dog | Puppy;

// The public catalog has no draft records or availability flag.
export const animals: Pet[] = [...dogs.male, ...dogs.females, ...puppies] as Pet[];
