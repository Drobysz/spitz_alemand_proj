import { NavElement } from "../../_components";
import s from "../../style.module.scss";

const PAGES = [
    { href: "/", label: "page d'accueil" },
    { href: "/dogs", label: "chiens" },
    { href: "/puppies", label: "chiots" },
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
