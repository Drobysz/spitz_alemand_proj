"use client";

import Image from "next/image";
import s from "./style.module.scss";
import { PanInfo, motion } from "framer-motion";
import { Dispatch, SetStateAction, useCallback, useEffect, useRef, WheelEvent } from "react";

export const Feed = ({
    images,
    imgIdx,
    setImgIdx,
    sizes,
    goodName,
    eager = false,
}: {
    images: string[];
    imgIdx: number;
    setImgIdx: Dispatch<SetStateAction<number>>;
    /** Rendered width hint, so the optimizer serves a fitting image. */
    sizes: string;
    /** Used to build descriptive alternative texts. */
    goodName?: string;
    eager?: boolean;
})=> {
    const containerRef = useRef<HTMLUListElement | null>(null);
    const itemsRef = useRef<Array<HTMLLIElement | null>>([]);

    const scrollToCurrentImage = useCallback((behavior: ScrollBehavior = "smooth")=> {
        const container = containerRef.current;
		const el = itemsRef.current[imgIdx];

        if (!container) return;

        if (imgIdx === 0) {
            container.scrollTo({ left: 0, behavior: behavior });
            return;
        }

        if (!el) return;

        container.scrollTo({
			behavior: behavior,
			left: el.offsetLeft - container.offsetLeft
		});
    }, [imgIdx]);

    useEffect(()=> {
        scrollToCurrentImage("smooth");
    }, [scrollToCurrentImage]);

    useEffect(() => {
        const container = containerRef.current;

        if (!container) return;

        let previousWidth = container.clientWidth;
        let previousHeight = container.clientHeight;

        
        const observer = new ResizeObserver(()=> {
            const width = container.clientWidth;
            const height = container.clientHeight;

            if (
                width === previousWidth &&
                height === previousHeight
            ) return;

            previousWidth = width;
            previousHeight = height;
            scrollToCurrentImage("instant");
        });

        observer.observe(container);

        return ()=> {
            observer.disconnect();
        }

    }, [scrollToCurrentImage]);

    const SWIPE_DISTANCE = 50;
    const SWIPE_VELOCITY = 500;
    const lastIdx = images.length - 1;

    const WHEEL_DISTANCE = 20;
    const wheelDeltaRef = useRef(0);
    const wheelTimeoutRef = useRef<NodeJS.Timeout | null>(null);
    const wheelLockedRef = useRef(false);

    const isEmpty = images.length < 1;

    const goNext = () => {
        setImgIdx((prev) => Math.min(prev + 1, lastIdx));
    }

    const goPrev = () => {
        setImgIdx((prev) => Math.max(prev - 1, 0));
    };

    const handleWheel = (e: WheelEvent<HTMLUListElement>) => {
        if (wheelLockedRef.current || !e.deltaX) return;

        wheelDeltaRef.current += e.deltaX;

        if (wheelTimeoutRef.current) {
            clearTimeout(wheelTimeoutRef.current);
        }

        wheelTimeoutRef.current = setTimeout(() => {
            wheelDeltaRef.current = 0;
        }, 120);

        if (Math.abs(wheelDeltaRef.current) < WHEEL_DISTANCE) return;
        
        if (e.deltaX > 0) {
            goNext();
        } else {
            goPrev();
        }

        wheelLockedRef.current = true;

        setTimeout(() => {
            wheelLockedRef.current = false;
        }, 500);
    };

    const handleSwipe = (
      _: MouseEvent | TouchEvent | PointerEvent,
      info: PanInfo
    ) => {
      const isSwipeLeft =
        info.offset.x < -SWIPE_DISTANCE || info.velocity.x < -SWIPE_VELOCITY;

      const isSwipeRight =
        info.offset.x > SWIPE_DISTANCE || info.velocity.x > SWIPE_VELOCITY;

      if (!setImgIdx 
          || imgIdx === undefined 
          || lastIdx === undefined
      ) return;

      if (isSwipeLeft) {
        goNext();
      }

      if (isSwipeRight) {
        goPrev();
      }
    };

    return (
        <motion.ul 
            className={s.feed}
            ref={containerRef}
            onPanEnd={handleSwipe}
            onWheelCapture={handleWheel}
        >
            {isEmpty &&
                <li
                    className="relative w-full h-full shrink-0"
                >
                    <Image
                        className="object-cover" 
                        src="/spitz.svg"
                        fill
                        sizes={sizes}
                        alt={""}
                    />
                </li>
            }
            {images.map((img, idx)=> 
                <li
                    key={`img-card-${idx}`}
                    className="relative w-full h-full shrink-0"

                    ref={(el) => {
                        itemsRef.current[idx] = el;
                    }}
                >
                    {img &&
                        <Image
                            className="object-cover" 
                            src={img}
                            fill
                            sizes={sizes}
                            loading={eager && idx === 0 ? "eager" : "lazy"}
                            alt={goodName ? `${goodName}, Spitz poméranien — vue ${idx + 1}` : ""}
                        />
                    }
                </li>
            )}
        </motion.ul>
    )
}
