"use client";

import { Category, SubCategory } from "@/types/Filters";
import s from "./style.module.scss";
import { cn } from "@/helpers";
import { boldonse } from "@/fonts/fonts";
import { useRouter } from "next/navigation";

const CATEGORIES = [
    "Chiens",
    "Chiots"
];

const SUBCATEGORIES = [
    "Mâles",
    "Femalles"
];

export const Filters = ({
    category,
    subcategory,
}: {
    category?: Category;
    subcategory?: SubCategory | null;
})=> {
    const router = useRouter();

    const handleCateforyClick = (newCategory: Category)=> {
        const subcategoryUrl = newCategory === "Chiens" 
            ? `&subcategory=${subcategory}` 
            : "";

        const url = encodeURI(
            `/dogs?category=${newCategory}${subcategoryUrl}`
        );
        router.push(url);
    };

    const handleSubcategoryClick = (newSubcategory: SubCategory)=> {
        if (category === "Chiots") return;

        const url = `/dogs?category=${category}&subcategory=${newSubcategory}`;
        router.push(url);
    };  

    return (
        <section
            className={cn(
                s.filters_section,
                boldonse.className
            )}
        >
            <h1 className={cn(
                s.title,
            )}>
                Filters:
            </h1>

            <div className={s.filter}>
                {CATEGORIES.map((cat)=>
                    <span
                        key={cat}
                        className={cn(
                            (category === cat) && s.filter_option__accented,
                            s.filter_option,
                        )}
                        onClick={()=> handleCateforyClick(cat as Category)}
                    >
                        {cat}
                    </span>
                )}
            </div>
            
            {subcategory &&
                <div className={s.filter}>
                    {SUBCATEGORIES.map((subcat)=>
                        <span
                            key={subcat}
                            className={cn(
                                (subcategory === subcat) && s.filter_option__accented,
                                s.filter_option
                            )}
                            onClick={()=> handleSubcategoryClick(subcat as SubCategory)}
                        >
                            {subcat}
                        </span>
                    )}
                </div>
            }
        </section>
    )
}
