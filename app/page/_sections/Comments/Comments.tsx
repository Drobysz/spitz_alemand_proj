import { RaisingText } from "@/components/animations/Texts/RaisingText/RaisingText";
import s from "./style.module.scss";
import { cn } from "@/helpers";
import { boldonse, raleway_regular } from "@/fonts/fonts";
import reviews from "@/json/reviews.json";
import Quote from "@/assets/quote.svg";
import { SplitText } from "@/components/animations/Texts/SplitText/SplitText";

export const Comments = ()=> {
    return (
        <section
            className={s.review_section}
        >
            <div className={s.inner_content}>
                <RaisingText as="h2"
                    className={cn(
                        s.title,
                        boldonse.className
                    )}
                >
                    Avis
                </RaisingText>

                <ul 
                    className={s.reviews_list}
                >
                    {reviews.map((review, idx)=>
                        <li
                            key={idx}
                            className={s.review_card}
                        >
                            <Quote 
                                className="w-5 h-5"
                            />
                            
                            <SplitText 
                                className={cn(
                                    boldonse.className,
                                    s.comment
                                )}
                                tag="p"
                            >
                                {review.comment}
                            </SplitText>

                            <div className={s.commentator_container}>
                                <span className={s.commentator_container__title}>
                                    {review.who}
                                </span>

                                <span className={cn(
                                    s.commentator_container__date,
                                    raleway_regular.className
                                )}>
                                    {review.when}
                                </span>
                            </div>
                        </li>
                    )}
                </ul>
            </div>
        </section>
    )
}
