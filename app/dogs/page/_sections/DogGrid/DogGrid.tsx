"use client";

import type { Category, SubCategory } from "@/types/Filters";
import { animals } from "@/libs/animals";
import {
    GalleryFrame,
    LeftGallery,
    RightGallery,
} from "./_sections";
import s from "./style.module.scss";
import { useEffect, useState } from "react";
import { Direction } from "./_sections/GalleryFrame/GalleryFrame.props";
import { DogCard } from "./DogCard/DogCard";

export function DogGrid({ 
    category, 
    subcategory 
}: { 
    category: Category; 
    subcategory: SubCategory | null 
}) {
    const [currentIdx, setCurrentIdx] = useState(0);
    const [direction, setDirection] = useState<Direction>(1);

    const sex = subcategory === "Femelles" ? "female" : "male";
    const pets = animals.filter(pet => "availableFrom" in pet
        ? category === "Chiots"
        : category === "Chiens" && pet.sex === sex);
    const images = pets.map(pet => pet.images[0]);

    const leftImages = images.filter((_, idx) => idx < currentIdx);
    const rightImages = images.filter((_, idx) => idx > currentIdx);

    return (
        <section 
            className={s.dog_grid}
            aria-label={subcategory ?? category}
        >
            <LeftGallery 
                images={leftImages}
            />
            <GalleryFrame
                dog={pets[currentIdx]}
                images={images}
                direction={direction}
                activeIndex={currentIdx}
                lastIndex={pets.length - 1}
                setActiveIndex={setCurrentIdx}
                setDirection={setDirection}
            />
            <RightGallery 
                images={rightImages}
            />
            <div 
                className={s.mobile_grid_section}
            >
                {pets.map(({ id, name, images, breed, birthDate }) => (
                    <DogCard 
                        key={id} 
                        dog={{ id, name, images, breed, birthDate }} 
                    />
                ))}
            </div>
        </section>
    );
}
