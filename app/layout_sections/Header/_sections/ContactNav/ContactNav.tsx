import { NavElement } from "../../_components";

export const ContactNav = ()=> {
    return (
        <nav>
            <ul className="flex gap-4">
                <NavElement
                    href="/gallery"
                >
                    links
                </NavElement>
                <NavElement
                    href="/contacts"
                >
                    contact
                </NavElement>    
            </ul>
        </nav>
    )
}
