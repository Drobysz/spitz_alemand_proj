import { Category, SubCategory } from "@/types/Filters";
import s from "./style.module.scss";
import { cn } from "@/helpers";
import { tiny5_duo } from "@/fonts/fonts";
import {
    Categories,
    Subcategories,
} from "./_sections";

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
                tiny5_duo.className
            )}
        >
            <Categories 
                category={category}
            />
            
            {subcategory &&
                <Subcategories 
                    subcategory={subcategory}
                />
            }
        </nav>
    )
}
