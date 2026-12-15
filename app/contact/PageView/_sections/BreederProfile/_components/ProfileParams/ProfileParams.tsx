import { cn } from "@/helpers";
import s from "./style.module.scss";
import { boldonse } from "@/fonts/fonts";
import { Fragment } from "react/jsx-runtime";

const profileParams = [
    { value: "Spitz nain", subtitle: "Loulou de Poméranie" },
    { value: "Doubs", subtitle: "près de Besançon" },
    { value: "France", subtitle: "Bourgogne-Franche-Comté" },
];

export const ProfileParams = ()=> {
    const paramsLen = profileParams.length;

    return (
        <div className={s.params_list}>
            {profileParams.map(({ value, subtitle }, idx)=>
                <Fragment key={value}>
                    <div
                        className={s.param_el}
                    >
                        <span className={cn(
                            s.param_el__value,
                            boldonse.className
                        )}>
                            {value}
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
