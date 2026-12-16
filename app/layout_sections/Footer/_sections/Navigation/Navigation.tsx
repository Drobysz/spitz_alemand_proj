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
                    <span className="text-sm max-[340px]:text-xs pr-1">
                        © <CurrentYear />
                    </span>
                    <span>
                        DFM. Tous droits réservés.
                    </span>
                </p>

                <UnderlinedInnerLink
                    href="https://drobysz.agency/fr"
                    colorLine="dark"
                    blank
                >
                    Développé par Drobysz
                </UnderlinedInnerLink>

                <UnderlinedInnerLink
                    href="/documents"
                    colorLine="dark"
                >
                    Mentions légales
                </UnderlinedInnerLink>
            </div>

            <div
                className={s.nav_columns_sect}
            >
                {footerNavigation.map(({ category_list, category_title })=> 
                    <nav
                        key={category_title}
                        aria-label={category_title}
                        className={s.nav_column}
                    >
                        <h3 className={s.nav_column__title}>
                            {category_title}
                        </h3>

                        <ul
                            className={s.nav_column__list}
                        >
                            {category_list.map(({ title, href, blank })=>
                                <UnderlinedLink
                                    key={title}
                                    href={href}
                                    blank={blank}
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
