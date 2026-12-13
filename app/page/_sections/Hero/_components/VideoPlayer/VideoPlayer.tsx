"use client";

import s from "./style.module.scss";

export const VideoPlayer = ()=> {
    return (
        <video
            autoPlay
            muted
            loop
            poster="/hero/poster.webp"
            playsInline
            className={s.video_tag_centralize}
        >
            <source 
                src="/hero/hero-desktop.webm"
                type="video/webm"
            />
        </video>
    )
}
