import { NavElement } from "../../_components";
import s from "../../style.module.scss";

const PAGES = [
    { href: "/", label: "about us" },
    { href: "/dogs", label: "chiens" },
    { href: "/puppies", label: "chiots" },
    { href: "/gallery", label: "gallery" },
];

export const PagesNav = ()=> {
    return (
        <nav>
            <ul className={s.nav}>
                {PAGES.map(({href, label})=> 
                    <NavElement
                        key={href}
                        href={href}
                    >
                        {label}
                    </NavElement>
                )}
            </ul>
        </nav>
    )
}
