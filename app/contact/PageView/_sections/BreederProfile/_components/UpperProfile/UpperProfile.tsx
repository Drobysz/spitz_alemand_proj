import { boldonse } from "@/fonts/fonts";
import { cn } from "@/helpers";
import Image from "next/image";
import s from "./style.module.scss";

export const UpperProfile = ()=> {
    return (
        <div className={s.profile_upper}>
            <div className="w-37.5 h-37.5">
                <Image
                    className={s.profile_upper__image}
                    src="/breeder.png"
                    width={150}
                    height={150}
                    alt="breeder"
                />
            </div>

            <div className={s.profile_upper__first_last_name_sect}>
                <span className={cn(
                    s.profile_upper__title,
                    boldonse.className
                )}>
                    Olena
                </span>

                <span className={cn(
                    s.profile_upper__subtitle,
                )}>
                    super éleveur
                </span>
            </div>
        </div>
    )
}
