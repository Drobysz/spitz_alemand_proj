import { cn } from "@/helpers";
import s from "./style.module.scss";
import Star from "@/assets/black_star.svg";
import { boldonse } from "@/fonts/fonts";
import { Fragment } from "react/jsx-runtime";
import { hr } from "framer-motion/client";

const profileParams = [
    { 
        value: ">100",
        subtitle: "chiens et chiots vendus",
    },
    { 
        value: "4.31",
        subtitle: "sur Google Maps",
        Icon: Star,
    },
    { 
        value: "10 ans",
        subtitle: "en tante qu'un éleveur",
    },
];

export const ProfileParams = ()=> {
    const paramsLen = profileParams.length;

    return (
        <div className={s.params_list}>
            {profileParams.map(({ value, subtitle, Icon }, idx)=> 
                <Fragment key={value}>
                    <div
                        className={s.param_el}
                    >
                        <span className={cn(
                            s.param_el__value,
                            boldonse.className
                        )}>
                            {value} {Icon && <Icon className="w-10 h-10" />}
                        </span>

                        <span className={s.param_el__subtitle}>
                            {subtitle}
                        </span>
                    </div>

                    {(paramsLen - 1 > idx) && 
                        <hr 
                            className={s.param_el__line}
                        />
                    }
                </Fragment>
            )}
        </div>
    )
}
