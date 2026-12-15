"use client";

import { SplitText } from "@/components/animations/Texts/SplitText/SplitText";
import { boldonse } from "@/fonts/fonts";
import { cn } from "@/helpers";
import s from "./style.module.scss";

export const QuoteCard = ()=> {
    return (
        <article className={s.quote_card}>

            <SplitText
                className={cn(
                    boldonse.className,
                    s.quote_text
                )}
                tag="p"
            >
                Vous vivez près de Besançon, dans un département voisin ou en Suisse romande ? Pour préparer l’arrivée d’un Spitz nain, parlons de votre quotidien, du temps que vous pourrez lui consacrer et du caractère que vous recherchez chez votre futur compagnon.
            </SplitText>
        </article>
    )
}