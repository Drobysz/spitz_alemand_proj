import { Thropy } from "@/components/animations/Thropy/Thropy";
import s from "./style.module.scss";
import {
    TrophyHeading,
    TrophyList
} from "./_sections";

export const PageView = ()=> {
    return (
        <div>
            <div 
                className={s.centralized_trophy}
            >
                <Thropy />
                <TrophyHeading />                
            </div>

            <TrophyList />
        </div>
    )
}
