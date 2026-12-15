import s from "./style.module.scss";
import {
    UpperProfile,
    ProfileParams,
    QuoteCard,
} from "./_components";

export const BreederProfile = ()=> {
    return (
        <section className={s.breeder_section}>
            <div className={s.centralized_content}>
                <article className={s.breeder_card}>
                    <UpperProfile />
                    <ProfileParams />
                </article>

                <QuoteCard />
            </div>
        </section>
    )
}
