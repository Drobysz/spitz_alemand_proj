import {
    Raleway,
    Montenegrin_Gothic_One,
    Boldonse
} from "next/font/google";

import localFont from 'next/font/local';

export const raleway_regular = Raleway({
    weight: "400"
});

export const boldonse = Boldonse({
    weight: "400"
});

export const montenegrin_gothic_one = Montenegrin_Gothic_One({
    weight: "400"
});

export const impact = localFont({
    src: "./ImpactLTStd.woff2"
});

export const arial_regular = localFont({
    src: "./ArialMT.woff2"
});
