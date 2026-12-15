import {
    Raleway,
    Montenegrin_Gothic_One,
    Boldonse
} from "next/font/google";

import localFont from 'next/font/local';

export const raleway_regular = Raleway({
    subsets: ["latin"],
    weight: "400"
});

export const boldonse = Boldonse({
    adjustFontFallback: false,
    subsets: ["latin"],
    weight: "400"
});

export const montenegrin_gothic_one = Montenegrin_Gothic_One({
    adjustFontFallback: false,
    preload: false,
    subsets: ["latin"],
    weight: "400"
});

export const impact = localFont({
    src: "./ImpactLTStd.woff2"
});

export const arial_regular = localFont({
    preload: false,
    src: "./ArialMT.woff2"
});
