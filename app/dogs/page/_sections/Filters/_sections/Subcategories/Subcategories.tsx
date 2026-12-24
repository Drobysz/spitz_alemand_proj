"use client";

import { cn } from "@/helpers";
import { SubCategory } from "@/types";
import Link from "next/link";
import s from "../../style.module.scss";
import { useState } from "react";
import { CursorPosition } from "../../types";
import { Cursor, FilterOption } from "../../_components";

const SUBCATEGORIES = [
    "Mâles",
    "Femelles"
];

export const Subcategories = ({
    subcategory
}: {
    subcategory?: SubCategory;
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
            {SUBCATEGORIES.map((itemSubcat)=>
                <FilterOption
                    key={itemSubcat}
                    className={cn(
                        (subcategory === itemSubcat) && s.filter_option__accented,
                        s.filter_option
                    )}
                    isActive={subcategory === itemSubcat}
                    href={`/dogs?category=Chiens&subcategory=${encodeURIComponent(itemSubcat)}`}
                    setPosition={setPosition}
                    setPositionClicked={setPositionClicked}
                    aria-current={subcategory === itemSubcat ? "true" : undefined}
                >
                    {itemSubcat}
                </FilterOption>
            )}

            <Cursor
                position={position}
            />
        </div>
    )
}
