"use client";

import s from "./style.module.scss";
import { useState } from "react";
import {
    Feed,
    Switchers,
    CardPagination,
} from "./_components";
import { Lens } from "@/components/animations/Lens/Lens";
import { useRouter } from "next/navigation";
import { cn } from "@/helpers";

// Without a `sizes` hint a `fill` image is treated as full-viewport wide
// and the largest source gets downloaded for every card.
const CARD_IMAGE_SIZES =
    "(max-width: 1224px) 33vw, 374px";
const LARGE_IMAGE_SIZES =
    "(max-width: 1224px) 50vw, 592px";

export const ImageSlider = ({
    images,
    goodId,
    isHrefActive = true,
    isLarge = false,
    goodName,
    className,
}: {
    images: string[];
    goodId: number;
    goodName?: string;
    isHrefActive?: boolean;
    isLarge?: boolean;
    className?: string;
})=> {
    const router = useRouter();
    const isServeralImages = images.length > 1;

    const [hover, setHover] = useState(false);
    const [imgIdx, setImgIdx] = useState(0);

    const handleClick = ()=> {
        if (isHrefActive) {
            router.push(`/dogs/${goodId}`);
        }
    };

    return (
        <div
            className={cn(
                className,
                s.slider,
                isLarge 
                    ? "h-150 max-[950px]:h-110 max-md:h-90" 
                    : "h-67.5 cursor-pointer"
        )}

            onClick={handleClick}
            onMouseEnter={()=> setHover(true)}
            onMouseLeave={()=> setHover(false)}
        >
            {isServeralImages &&
                <Switchers 
                    hover={hover}
                    imgIdx={imgIdx}
                    lastIdx={images.length - 1}
                    setImgIdx={setImgIdx}
                />
            }
            {isServeralImages &&
                <CardPagination 
                    hover={hover}
                    imgIdx={imgIdx}
                    qntty={images.length}
                    setImgIdx={setImgIdx}
                />
            }
            {isLarge && (
                <Lens>
                    <Feed
                        images={images}
                        imgIdx={imgIdx}
                        setImgIdx={setImgIdx}
                        sizes={LARGE_IMAGE_SIZES}
                        eager
                        goodName={goodName}
                    />
                </Lens>
            )}
            {!isLarge &&
                <Feed
                    images={images}
                    imgIdx={imgIdx}
                    setImgIdx={setImgIdx}
                    sizes={CARD_IMAGE_SIZES}
                    goodName={goodName}
                />
            }
        </div>
    )
}
