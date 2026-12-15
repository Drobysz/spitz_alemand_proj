import { LoaderCircle } from "lucide-react";

export const CentralizedProgressLoading = ()=> {
    return (
        <div
            className="
                flex
                items-center
                justify-center
                h-screen
                text-red-700
            "
        >
            <LoaderCircle className="animate-spin" role="status" aria-label="Chargement"
                size={30}
                color="inherit"
            />
        </div>
    )
}
