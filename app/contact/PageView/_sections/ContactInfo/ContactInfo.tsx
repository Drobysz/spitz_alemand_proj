"use client";

import { cn } from "@/helpers";
import s from "./style.module.scss";
import { Copy } from "lucide-react";
import { boldonse } from "@/fonts/fonts";
import Link from "next/link";
import { GlobalContext } from "@/app/global_context/global.context";
import { useContext } from "react";

import { business } from "@/libs/business";

const PHONE_NUMBER = business.phone;
const WHATSAPP_LINK = `https://wa.me/${PHONE_NUMBER}`;

export const ContactInfo = ({
    className
}: {
    className?: string;
})=> {
    const { setNotification } = useContext(GlobalContext);

    const copyNumber = ()=> {
        navigator.clipboard.writeText(PHONE_NUMBER);
        setNotification({
            status: "success",
            text: "Numéro copié"
        })
    }

    return (
        <section
            className={cn(
                className,
                s.contact_section
            )}
        >
            <article
                className={cn(
                    s.contact_card,
                    boldonse.className
                )}
            >
                <button 
                    className={s.contact_copy}
                    aria-label={`Copier le numéro +${PHONE_NUMBER}`}
                    onClick={copyNumber}
                >
                    <Copy 
                        className={s.copy_icon}
                    />
                    +{PHONE_NUMBER}
                </button>

                <Link
                    href={WHATSAPP_LINK}
                    target="_blank"
                    className={s.contact_copy}
                >
                    whatsapp
                </Link>
            </article>
        </section>
    )
}