import { cn } from "@/helpers";
import s from "./style.module.scss";
import { boldonse, raleway_regular } from "@/fonts/fonts";

export const TrophyHeading = ()=> {
    return (
        <div
            className={s.heading}
        >
            <h1 className={cn(
                s.title,
                boldonse.className
            )}>
                Nos victoires
            </h1>

            <p className={cn(
                s.subtitle,
                raleway_regular.className
            )}>
                Le charme et l&apos;éclat de nos spitzs 
                sont inébranlables, comme le prouvent nos victoires.
            </p>
        </div>
    )
}
