import { MAIN_PAGES, OTHER_PAGES } from "../../libs";
import s from "./style.module.scss";
import { NavElement } from "../../_components";
import { motion } from "framer-motion"; 
import { cn } from "@/helpers";
import { Dispatch, SetStateAction } from "react";

export const MobileMenu = ({
    setOpen
}: {
    setOpen: Dispatch<SetStateAction<boolean>>;
})=> {
    const pages = [...MAIN_PAGES, ...OTHER_PAGES];
    const handleClick = ()=> {
        setOpen(false);
    }

    return (
        <motion.nav 
            className={s.mobile_nav_wrapper}
            initial={{
                clipPath: "inset(0% 0% 100% 0%)"
            }}
            animate={{
                clipPath: "inset(0% 0% 0% 0%)"
            }}
            exit={{
                clipPath: "inset(0% 0% 100% 0%)"
            }}
            transition={{
                duration: 0.6,
                ease: [0.22, 1, 0.36, 1]
            }}
        >
            <ul 
                className={s.mobile_nav}
                onClick={handleClick}
            >
                {pages.map(({href, label}, idx)=>
                    <NavElement
                        key={href}
                        href={href}
                        className={cn(
                            s.mobile_nav_el,
                            idx === 0 && "border-t-0!"
                        )}
                    >
                        {label}
                    </NavElement>
                )}
            </ul>
        </motion.nav>
    )
}
