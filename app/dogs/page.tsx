import { Suspense } from "react";
import { PageView } from "./page/PageView";

export default function DogsPage () {
    return (
        <Suspense>
            <PageView />
        </Suspense>
    )
}
