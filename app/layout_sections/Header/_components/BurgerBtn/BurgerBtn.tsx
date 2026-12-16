"use client";

import { cn } from "@/helpers";
import { motion, Transition, Variants } from "framer-motion";
import s from "./style.module.scss";
import { BurgerBtnProps } from "./BurgerBtn.props";
import { transition, variants } from "./framer-values";

export const BurgerBtn = ({
    className,
    open,
    ...props
}: BurgerBtnProps)=> {

    return (
        <button 
            {...props}
            className={cn(
                className,
                s.burger_btn
            )}
        >
            <motion.hr 
                className={cn(
                    s.line
                )}

                animate={open ? "animateOne" : "initialOne"}

                variants={variants}
                transition={transition}
            />
            <motion.hr 
                className={cn(
                    s.line
                )}

                animate={open ? "animateTwo" : "initialTwo"}

                variants={variants}
                transition={transition}
            />
        </button>
    )
}
