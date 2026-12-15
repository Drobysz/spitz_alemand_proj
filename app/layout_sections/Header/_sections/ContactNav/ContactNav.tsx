import { NavElement } from "../../_components";

const PAGES = [
    { href: "/documents", label: "documents" },
    { href: "/contact", label: "contact" },
];

export const ContactNav = ()=> {
    return (
        <nav aria-label="Informations">
            <ul className="flex gap-4">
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
