"use client";

import { useSearchParams } from "next/navigation";
import { 
    Filters,
    DogGrid,
} from "./_sections";
import { Category, SubCategory } from "@/types/Filters";

export const PageView = ()=> {
    const sp = useSearchParams();
    
    const сategory = (sp.get("category") ?? "Chiens") as Category;

    const isChiens = сategory && сategory === "Chiens";
    const subcategory = (sp.get("subcategory") || (isChiens ? "Mâles" : "")) as SubCategory;

    return (
        <div className="flex justify-center pt-5">
            <div className="max-w-300 w-full flex flex-col gap-2.5 pb-20">
                <Filters 
                    category={сategory}
                    subcategory={subcategory}
                />

                <DogGrid 
                    category={сategory}
                    subcategory={subcategory}
                />
            </div>
        </div>
    )
}
