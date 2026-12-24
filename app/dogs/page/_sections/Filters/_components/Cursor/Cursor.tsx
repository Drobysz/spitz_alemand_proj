"use client";

import { cn } from "@/helpers";
import { CursorPosition } from "../../types";
import { motion } from "framer-motion";
import s from "./style.module.scss";

export const Cursor = ({ 
    position 
}: { 
    position: CursorPosition;
})=> {
    return (
        <motion.span
            animate={{ ...position }}
            className={cn(
                s.cursor,
                "bg-brand/50"
            )}
        />
    );
};
