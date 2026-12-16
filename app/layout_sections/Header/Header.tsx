"use client";

import { HeaderWrapper } from "./_components";
import {
    PagesNav,
    ContactNav,
    MobileMenu
} from "./_sections";
import s from "./style.module.scss";
import SpitzLogo from "@/assets/spitz.svg";
import { BurgerBtn } from "./_components";
import { useContext } from "react";
import { AnimatePresence } from "framer-motion";
import { cn } from "@/helpers";
import { GlobalContext } from "@/app/global_context/global.context";

export const Header = ()=> {
    const { isMenuWindowOpen, setIsMenuOpen } = useContext(GlobalContext);

    const handleClick = ()=> {
        setIsMenuOpen(prev => !prev);
    };

    return (
        <HeaderWrapper
            className={cn(
                s.header,
                isMenuWindowOpen && "bg-white! shadow-card"
            )}
            open={isMenuWindowOpen}
        >
            <div className={s.desktop_nav}>
                <BurgerBtn
                    className="min-[900px]:hidden"
                    open={isMenuWindowOpen}
                    onClick={handleClick}
                />
                <PagesNav 
                    className="max-[900px]:hidden"
                />
                <SpitzLogo 
                    className={s.centralize}
                />
                <ContactNav />
            </div>

            <AnimatePresence
                initial={false}
                mode="wait"
            >
                {isMenuWindowOpen && <MobileMenu 
                    key="mobile-menu"
                    setOpen={setIsMenuOpen}
                />}
            </AnimatePresence>
        </HeaderWrapper>
    )
}
