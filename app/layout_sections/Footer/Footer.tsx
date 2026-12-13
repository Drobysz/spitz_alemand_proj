import s from "./style.module.scss";
import {
    BrandIndentity,
    Navigation,
} from "./_sections";
import { cn } from "@/helpers";

export const Footer = ()=> {
    return (
        <footer
            className={cn(
                s.footer,
                "bg-brand-dark"
            )}
        >
            <BrandIndentity />
            <Navigation />
        </footer>
    )
}
