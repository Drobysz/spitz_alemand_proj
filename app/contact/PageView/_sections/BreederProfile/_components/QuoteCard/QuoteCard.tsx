"use client";

import Quote from "@/assets/quote.svg";
import { boldonse } from "@/fonts/fonts";
import { cn } from "@/helpers";
import s from "./style.module.scss";

export const QuoteCard = ()=> {
    return (
        <article className={s.quote_card}>
            <Quote
                className="w-5 h-5"
            />

            <p
                className={cn(
                    boldonse.className,
                    s.quote_text
                )}
            >
                Élever des Spitz poméraniens, c’est transmettre bien plus qu’une passion pour une race. C’est préserver sa beauté, respecter sa nature et accompagner chaque chiot dans ses premiers pas, avec l’espoir qu’il apporte autant de bonheur à sa future famille qu’il en a apporté à la mienne.
            </p>
        </article>
    )
}