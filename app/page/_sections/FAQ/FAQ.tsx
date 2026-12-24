"use client";

import { useState } from "react";
import s from "./style.module.scss";
import faqs from "@/json/faq.json";
import { boldonse, raleway_regular } from "@/fonts/fonts";
import cn from "classnames";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import { FaqCardInterface } from "./FAQ.interface";

const FaqCard = ({
    faqEl,
    faqId,
    questionId,
    handleClick,
}: FaqCardInterface)=> {
    const [hover, setHover] = useState(false);
    const isChosen = faqId === questionId;

    return (
        <li
            className={cn(
                s.faq_element,
                !isChosen && "cursor-pointer hover:opacity-90"
            )}
            onMouseEnter={()=> setHover(true)}
            onMouseLeave={()=> setHover(false)}
            onClick={() => handleClick(faqId)}
        >
                <button
                    className="shrink-0 w-full"
                    type="button"
                    aria-expanded={isChosen}
                    aria-controls={`answer-${faqId}`}
                >
                    <h3
                        className={cn(
                            s.faq_element__upper_part, 
                            "w-full text-left"
                        )}
                    >
                        <span className={cn(
                            boldonse.className,
                            s.faq_element__enum_tag,
                        )}>
                            {faqId + 1}
                        </span>
                        <span className={s.faq_element__title_arrow_space}>
                            <motion.span className={cn(
                                boldonse.className,
                                s.faq_element__title,
                                { ["scale-103"]: hover && !isChosen }
                            )}>
                                {faqEl.question}
                            </motion.span>

                            <span className={s.faq_element__arrow_wrap}>
                                <X
                                    className={cn(
                                        s.faq_element__arrow,
                                        (hover || isChosen) ? "rotate-0" : "rotate-45"
                                    )}
                                />
                            </span>
                        </span>
                    </h3>
                </button>
            <motion.div
                id={`answer-${faqId}`}
                aria-hidden={!isChosen}
                className={cn("overflow-hidden", s.answer)}
                initial={false}
                animate={{ height: isChosen ? "auto" : 0, opacity: isChosen ? 1 : 0 }}
                transition={{
                    ease: [0.76, 0, 0.24, 1],
                    duration: 0.4
                }}
            >
                <p className={cn(
                    raleway_regular.className,
                    s.faq_element__answer
                )}>
                    {faqEl.response}
                </p>
            </motion.div>
        </li>
    )
}

export const FAQ = ()=> {
    const [questionId, setQuestionId] = useState<number | null>(0);
    const handleClick = (id: number)=> {
        setQuestionId(prev => prev === id ? null : id);
    };

    return (
        <section
            className={s.section}
        >
            <h2 className={cn(
                boldonse.className,
                s.title
            )}>
                FAQ
            </h2>

            <ul className={s.faq_list}>
                {faqs.map((faq, idx)=> 
                    <FaqCard 
                        key={faq.id}
                        faqEl={faq}
                        faqId={idx}
                        questionId={questionId}
                        handleClick={handleClick}
                    />
                )}
            </ul>
        </section>
    )
}
