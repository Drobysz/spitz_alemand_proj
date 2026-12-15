import { Details } from "./_components/Details";
import styles from "./style.module.scss";

export const sections = [
    {
        title: "Éditeur du site",
        content: (
            <Details fields={[
                ["Nom ou dénomination sociale", process.env.LEGAL_PUBLISHER_NAME],
                ["Forme juridique", process.env.LEGAL_FORM],
                ["Capital social", process.env.LEGAL_SHARE_CAPITAL, "optional"],
                ["Adresse", process.env.LEGAL_ADDRESS],
                ["SIREN", process.env.LEGAL_SIREN],
                ["RCS", process.env.LEGAL_RCS, "optional"],
                ["TVA intracommunautaire", process.env.LEGAL_VAT_NUMBER, "optional"],
                ["Activité réglementée", process.env.LEGAL_ACTIVITY_DETAILS, "optional"],
                ["Adresse électronique", process.env.LEGAL_EMAIL, "email"],
                ["Téléphone", process.env.LEGAL_PHONE, "phone"],
            ]} />
        ),
    },
    {
        title: "Publication",
        content: (
            <Details fields={[
                ["Direction de la publication", process.env.LEGAL_PUBLICATION_DIRECTOR],
                ["Responsable de la rédaction", process.env.LEGAL_EDITOR_IN_CHIEF, "optional"],
            ]} />
        ),
    },
    {
        title: "Hébergement",
        content: (
            <Details fields={[
                ["Hébergeur", process.env.LEGAL_HOST_NAME],
                ["Adresse", process.env.LEGAL_HOST_ADDRESS],
                ["Téléphone", process.env.LEGAL_HOST_PHONE, "phone"],
                ["Autres prestataires de stockage", process.env.LEGAL_DATA_STORAGE, "optional"],
            ]} />
        ),
    },
    {
        title: "Propriété intellectuelle",
        content: (
            <p>
                Les textes, photos et vidéos du site appartiennent à leurs auteurs ou
                aux titulaires des droits. Pour les réutiliser en dehors des exceptions
                prévues par la loi, demandez leur autorisation préalable. Vous pouvez
                contacter l’élevage pour connaître l’auteur d’une photo ou d’une vidéo.
            </p>
        ),
    },
    {
        title: "Médiation de la consommation",
        content: (
            <>
                <p className={styles.mediation_intro}>
                    En cas de litige, adressez d’abord une réclamation écrite à l’élevage
                    par courrier ou par e-mail aux coordonnées indiquées ci-dessus.
                    Si le litige persiste, vous pouvez saisir gratuitement le médiateur
                    de la consommation désigné par l’élevage.
                </p>
                <Details fields={[
                    ["Médiateur", process.env.LEGAL_MEDIATOR_NAME],
                    ["Adresse", process.env.LEGAL_MEDIATOR_ADDRESS],
                    ["Site internet", process.env.LEGAL_MEDIATOR_URL, "url"],
                ]} />
            </>
        ),
    },
];