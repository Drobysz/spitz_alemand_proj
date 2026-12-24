import {
    Raleway,
    Boldonse,
    Tiny5_Duo,
    BBH_Bartle,
} from "next/font/google";

import localFont from 'next/font/local';

export const raleway_regular = Raleway({
    subsets: ["latin"],
    weight: "400"
});

export const bbh = BBH_Bartle({
    weight: "400",
});

export const tiny5_duo = Tiny5_Duo({
    subsets: ["latin"],
});

export const boldonse = Boldonse({
    adjustFontFallback: false,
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
