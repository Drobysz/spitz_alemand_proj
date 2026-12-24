import { Filters, DogGrid } from "./_sections";
import type { Category, SubCategory } from "@/types/Filters";

export async function PageView({ searchParams }: Pick<PageProps<"/dogs">, "searchParams">) {
    const { category, subcategory } = await searchParams;
    const puppies = category === "Chiots";
    // Preserve bookmarks created before the French spelling was corrected.
    const female = subcategory === "Femelles" || subcategory === "Femalles";
    return (
        <Listing
            category={puppies ? "Chiots" : "Chiens"}
            subcategory={puppies ? null : female ? "Femelles" : "Mâles"}
        />
    );
}

function Listing({ 
    category, 
    subcategory 
}: { 
    category: Category; 
    subcategory: SubCategory | null 
}) {
    return (
        <div className="flex justify-center pt-5">
            <div
                className="
                    w-full flex
                    flex-col gap-2.5 pb-10
                    max-[470px]:pb-0
                    max-[460px]:gap-1
                "
            >
                <Filters 
                    category={category}
                    subcategory={subcategory}
                />
                <DogGrid 
                    key={`${category}-${subcategory}`}
                    category={category} 
                    subcategory={subcategory}
                />
            </div>
        </div>
    );
}
