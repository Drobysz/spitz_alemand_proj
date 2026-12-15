import s from "./style.module.scss";

export const VideoPlayer = ()=> {
    return (
        <video
            aria-hidden="true"
            preload="metadata"
            autoPlay
            muted
            loop
            poster="/hero/poster.webp"
            playsInline
            className={s.video_tag_centralize}
        >
            <source media="(max-width: 767px) and (orientation: portrait)" src="/hero/mobile-mobile.webm" type="video/webm" />
            <source
                src="/hero/hero-desktop.webm"
                type="video/webm"
            />
        </video>
    )
}
