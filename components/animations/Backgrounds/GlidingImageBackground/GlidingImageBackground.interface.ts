import { HTMLMotionProps } from "framer-motion";
import { ReactNode } from "react";

export interface GlidingImageBackgroundProps extends HTMLMotionProps<"div"> {
    img_url: string;
    /** Leave empty for decorative backgrounds. */
    img_alt?: string;
    withShadow?: boolean;
    scaling?: boolean;
    className?: string;
    children: ReactNode;
}
