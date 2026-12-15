import { NavElement } from "../../_components";
import s from "../../style.module.scss";

const PAGES = [
    { href: "/", label: "page d'accueil" },
    { href: "/dogs", label: "chiens" },
    { href: "/dogs?category=Chiots", label: "chiots" },
];

export const PagesNav = ()=> {
    return (
        <nav aria-label="Navigation principale">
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
