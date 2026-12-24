"use client";

import { cn } from "@/helpers";
import { Category } from "@/types";
import Link from "next/link";
import s from "../../style.module.scss";
import { useState } from "react";
import { CursorPosition } from "../../types";
import { Cursor, FilterOption } from "../../_components";

const CATEGORIES = [
    "Chiens",
    "Chiots"
];

export const Categories = ({
    category
}: {
    category?: Category;
})=> {
    // Position when tab is being hovered
    const [position, setPosition] = useState<CursorPosition>({
        left: 0,
        width: 0,
    });

    // Position when tab was clicked
    const [positionClicked, setPositionClicked] = useState<CursorPosition>({
        left: 0,
        width: 0,
    });

    return (
        <div 
            className={s.filter}
            onMouseLeave={()=> setPosition(positionClicked)}
        >
            {CATEGORIES.map((itemCat)=>
                <FilterOption
                    key={itemCat}
                    className={cn(
                        (category === itemCat) && s.filter_option__accented,
                        s.filter_option
                    )}
                    isActive={category === itemCat}
                    href={itemCat === "Chiots" ? "/dogs?category=Chiots" : "/dogs"}
                    setPosition={setPosition}
                    setPositionClicked={setPositionClicked}
                    aria-current={category === itemCat ? "true" : undefined}
                >
                    {itemCat}
                </FilterOption>
            )}

            <Cursor
                position={position}
            />
        </div>
    )
}
