import { NavElement } from "../../_components";
import s from "../../style.module.scss";
import { MAIN_PAGES } from "../../libs";

export const PagesNav = ({
    className
}: {
    className?: string;
})=> {
    return (
        <nav
            className={className}
            aria-label="Navigation principale"
        >
            <ul className={s.nav}>
                {MAIN_PAGES.map(({href, label})=> 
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
