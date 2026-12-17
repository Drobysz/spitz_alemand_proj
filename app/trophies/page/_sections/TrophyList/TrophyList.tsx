"use client";

import trophies from "@/json/trophies.json";
import s from "./style.module.scss";
import { useState } from "react";
import { FollowingImageFrame } from "@/components";
import { cn } from "@/helpers";
import { boldonse, raleway_regular } from "@/fonts/fonts";
import Image from "next/image";

export const TrophyList = ()=> {
    const [visible, setVisible] = useState(false);
    const [currentImage, setCurrentImage] = useState<string | null>(null);

    const handleListEnter = ()=> {
        setVisible(true);
    }

    const handleListLeave = ()=> {
        setVisible(false);
        setCurrentImage(null);
    }

    const handleListElementEnter = (
        src: string | null
    )=> {
        setCurrentImage(src);
    }

    return (
        <div
            className={s.centralize_list}
        >
            <ul 
                className={s.trophy_list}
                onMouseEnter={handleListEnter}
                onMouseLeave={handleListLeave}
            >
                {trophies.map((trophy)=>
                    <li
                        key={trophy.id}
                        className={s.trophy_el}
                        onMouseEnter={()=> handleListElementEnter(trophy.image)}
                    >
                        <div className={s.trophy_heading}>
                            <h2 className={cn(s.tropy_el__event)}>
                                {trophy.award}
                            </h2>

                            <div
                                className={s.trophy_heading__info}
                            >
                                <span className={raleway_regular.className}>
                                    {trophy.date}
                                </span>

                                <span className={cn(
                                    s.trophy_heading__juge,
                                    boldonse.className
                                )}>
                                    {trophy.event}
                                </span>
                            </div>
                        </div>
                        {trophy.image &&
                            <Image
                                className={s.trophy_el__illustration}
                                src={trophy.image}
                                width={400}
                                height={250}
                                alt={trophy.event}
                            />
                        }
                    </li>
                )}
            </ul>
            <FollowingImageFrame
                src={currentImage} 
                visible={visible}
                className="max-[720px]:hidden"
            />
        </div>
    )
}
