"use client";

import { HeaderWrapper } from "./_components";
import {
    PagesNav,
    ContactNav
} from "./_sections";
import s from "./style.module.scss";
import SpitzLogo from "@/assets/spitz.svg";

export const Header = ()=> {
    return (
        <HeaderWrapper
            className={s.header}
        >
            <PagesNav />
            <SpitzLogo 
                className={s.centralize}
            />
            <ContactNav />
        </HeaderWrapper>
    )
}
