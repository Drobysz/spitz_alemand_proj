import { Category, SubCategory } from "@/types/Filters";
import s from "./style.module.scss";
import { cn } from "@/helpers";
import { boldonse } from "@/fonts/fonts";
import Link from "next/link";

const CATEGORIES = [
    "Chiens",
    "Chiots"
];

const SUBCATEGORIES = [
    "Mâles",
    "Femelles"
];

export const Filters = ({
    category,
    subcategory,
}: {
    category?: Category;
    subcategory?: SubCategory | null;
})=> {
    return (
        <nav aria-label="Filtrer les Spitz"
            className={cn(
                s.filters_section,
                boldonse.className
            )}
        >
            <span 
                className={s.title}
            >
                Filtres
            </span>

            <div className={s.filter}>
                {CATEGORIES.map((cat)=>
                    <Link
                        key={cat}
                        className={cn(
                            (category === cat) && s.filter_option__accented,
                            s.filter_option,
                        )}
                        href={cat === "Chiots" ? "/dogs?category=Chiots" : "/dogs"}
                        aria-current={category === cat ? "true" : undefined}
                    >
                        {cat}
                    </Link>
                )}
            </div>
            
            {subcategory &&
                <div className={s.filter}>
                    {SUBCATEGORIES.map((subcat)=>
                        <Link
                            key={subcat}
                            className={cn(
                                (subcategory === subcat) && s.filter_option__accented,
                                s.filter_option
                            )}
                            href={`/dogs?category=Chiens&subcategory=${encodeURIComponent(subcat)}`}
                            aria-current={subcategory === subcat ? "true" : undefined}
                        >
                            {subcat}
                        </Link>
                    )}
                </div>
            }
        </nav>
    )
}
