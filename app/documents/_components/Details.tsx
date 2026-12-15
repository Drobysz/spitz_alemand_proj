import { Field } from "../types";
import styles from "../style.module.scss";

export function Details({ fields }: { fields: Field[] }) {
    return (
        <dl className={styles.details}>
            {fields.map(([label, raw, mode]) => {
                const value = raw?.trim();
                if (mode === "optional" && !value) return null;

                let href: string | undefined;
                if (value) {
                    if (mode === "email") href = `mailto:${value}`;
                    if (mode === "phone") href = `tel:${value.replace(/[^+0-9]/g, "")}`;
                    if (mode === "url" && /^https?:\/\//i.test(value)) href = value;
                }

                return (
                    <div key={label} className={styles.field}>
                        <dt className={styles.label}>{label}</dt>
                        <dd className={styles.value}>
                            {href ? (
                                <a href={href} className={styles.link}>
                                    {value}
                                </a>
                            ) : value || "À compléter"}
                        </dd>
                    </div>
                );
            })}
        </dl>
    );
}
