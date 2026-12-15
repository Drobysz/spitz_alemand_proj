export type Spec = {
    title: string;
    key: string;
};

interface DogProfile {
    id: number;
    name: string;
    breed: string;
    sex: "male" | "female";
    birthDate: string;
    lofRegistered: boolean;
    father: string;
    mother: string;
    images: string[];
    sourceUrl: string;
}

export interface Dog extends DogProfile {
    color: string | null;
    microchip: string;
    registrationNumber: string | null;
    rating: string | null;
    dnaTested: boolean | null;
}

export interface Dogs {
    male: Dog[];
    females: Dog[];
}

export interface Puppy extends DogProfile {
    availableFrom: string;
    litterCode: string;
}
