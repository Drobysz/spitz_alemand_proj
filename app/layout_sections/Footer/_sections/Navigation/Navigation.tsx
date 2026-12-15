import { UnderlinedInnerLink } from "@/components/animations/UnderlinedLink/UnderlinedInnerLink";
import { CurrentYear } from "@/components/CurrentYear/CurrentYear";
import s from "./style.module.scss";
import { raleway_regular } from "@/fonts/fonts";
import { cn } from "@/helpers";
import footerNavigation from "./libs";
import { UnderlinedLink } from "@/components/animations/UnderlinedLink/UnderlinedLink";

export const Navigation = ()=> {
    return (
        <section
            className={cn(
                s.navigation,
                raleway_regular.className
            )}
        >
            <div className={s.copyright}>
                <p>
                    <span className="text-sm pr-1">
                        © <CurrentYear />
                    </span>
                    <span>
                        DFM. Tous droits réservés.
                    </span>
                </p>

                <UnderlinedInnerLink
                    href="#"
                    colorLine="dark"
                >
                    Mentions legales
                </UnderlinedInnerLink>
            </div>

            <div
                className={s.nav_columns_sect}
            >
                {footerNavigation.map(({ category_list, category_title })=> 
                    <nav
                        key={category_title}
                        className={s.nav_column}
                    >
                        <h3 className={s.nav_column__title}>
                            {category_title}
                        </h3>

                        <ul
                            className={s.nav_column__list}
                        >
                            {category_list.map(({ title, href })=>
                                <UnderlinedLink
                                    key={title}
                                    href={href}
                                    colorLine="primary"
                                >
                                    {title}
                                </UnderlinedLink>
                            )}
                        </ul>
                    </nav>
                )}
            </div>
        </section>
    )
}
