import { cn } from "@/helpers";
import s from "./style.module.scss";

export const IntroductionParagrah = ()=> {
    return (
        <section
            className={s.intro_paragraph_section}
        >
            <div>
                <p className={cn(
                    s.intro_paragraph,
                )}>
                    Dans le Doubs, près de Besançon, De la Fortune de Magie se consacre
                    au Spitz nain, aussi appelé Loulou de Poméranie. 
                    Une passion pour ces petits chiens au caractère singulier, 
                    dont la beauté, la vivacité et l’affection font des compagnons 
                    de vie extraordinaires.
                </p>
            </div>
        </section>
    )
}