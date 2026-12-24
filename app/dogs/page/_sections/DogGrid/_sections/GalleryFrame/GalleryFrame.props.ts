import { Pet } from "@/libs/animals";
import { Dispatch, ReactNode, SetStateAction } from "react";

export type Direction = 1 | -1;

export interface GalleryFrameProps {
    images: string[];
    alts?: string[];
    activeIndex: number;
    lastIndex: number;
    direction: Direction;
    dog: Pick<Pet, "id" | "name" | "images" | "breed" | "birthDate">;
    className?: string;
    children?: ReactNode;
    setActiveIndex: Dispatch<SetStateAction<number>>;
    setDirection: Dispatch<SetStateAction<Direction>>;
}
