import { Dog, Puppy } from "@/types/Dogs";

export function isPuppy (pet: Dog | Puppy): pet is Puppy {
    return (pet as Puppy).availableFrom !==undefined;
}

export function booleanAnswer (res: boolean) {
    return res ? "Oui" : "Non";
}