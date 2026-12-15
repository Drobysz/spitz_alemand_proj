import { cn } from "@/helpers";
import s from "./style.module.scss";

export const IntroductionParagrah = ()=> {
    return (
        <section
            className={s.intro_paragraph_section}
        >
            <p className={cn(
                s.intro_paragraph,
            )}>
                De la Fortune de Magie est un élevage consacré 
                au Spitz nain, aussi appelé Loulou de Poméranie. 
                Une passion pour ces petits chiens au caractère singulier, 
                dont la beauté, la vivacité et l’affection font des compagnons 
                de vie extraordinaires.
            </p>
        </section>
    )
}