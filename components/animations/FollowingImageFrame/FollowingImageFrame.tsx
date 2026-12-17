"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/helpers/cn";
import s from "./style.module.scss";

type FollowingImageFrameProps = {
    src: string | null;
    visible: boolean;
    className?: string;
};

const width = 560;
const height = 784;
const padding = 64;

// Use two perpendicular passes so remote photos work without WebGL texture CORS.
function createRenderer(canvas: HTMLCanvasElement) {
    const photo = document.createElement("canvas");
    photo.width = width;
    photo.height = height;
    const buffer = document.createElement("canvas");
    buffer.width = canvas.width = width + 2 * padding;
    buffer.height = canvas.height = height + 2 * padding;

    const crop = photo.getContext("2d");
    const rows = buffer.getContext("2d");
    const output = canvas.getContext("2d");
    if (!crop || !rows || !output) return;

    const previous = document.createElement("canvas");
    previous.width = width;
    previous.height = height;
    const snapshot = previous.getContext("2d");
    if (!snapshot) return;

    let incoming: HTMLImageElement | null = null;
    let started = 0;

    function slideTo(image: HTMLImageElement, animate: boolean) {
        // Preserve the actual frame if another hover interrupts the slide.
        if (animate) snapshot?.drawImage(photo, 0, 0);
        incoming = image;
        started = animate ? performance.now() : -Infinity;
    }

    const draw = (dx: number, dy: number, time: number) => {
        if (incoming) {
            const progress = Math.min(1, Math.max(0, (time - started) / 480));
            const offset = Math.round(height * (1 - progress) ** 3);
            const scale = Math.max(width / incoming.naturalWidth, height / incoming.naturalHeight);
            const w = incoming.naturalWidth * scale;
            const h = incoming.naturalHeight * scale;

            crop.clearRect(0, 0, width, height);
            if (offset) crop.drawImage(previous, 0, height - offset);
            // Crop to the frame before sliding so oversized photos never overlap the seam.
            crop.drawImage(incoming, (w - width) / (2 * scale), (h - height) / (2 * scale),
                width / scale, height / scale, 0, -offset, width, height);
            if (progress === 1) incoming = null;
        }
        output.clearRect(0, 0, canvas.width, canvas.height);
        if (Math.abs(dx) < 1 && Math.abs(dy) < 1) {
            output.drawImage(photo, padding, padding);
            return !!incoming;
        }

        rows.clearRect(0, 0, buffer.width, buffer.height);
        for (let y = 0; y < height; y += 2) {
            const shift = Math.round(dx * Math.sin(Math.PI * y / height));
            rows.drawImage(photo, 0, y, width, 2, padding + shift, padding + y, width, 2);
        }
        for (let x = 0; x < buffer.width; x += 2) {
            const shift = Math.round(dy * Math.sin(Math.PI * (x - padding) / width));
            output.drawImage(buffer, x, padding, 2, height, x, padding + shift, 2, height);
        }
        return !!incoming;
    };
    return { slideTo, draw };
}

export function FollowingImageFrame({ src, visible, className }: FollowingImageFrameProps) {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const setSource = useRef<((src: string | null) => void) | null>(null);

    useEffect(() => {
        const canvas = document.createElement("canvas");
        const renderer = createRenderer(canvas);
        if (!renderer) return;
        canvasRef.current = canvas;
        canvas.setAttribute("aria-hidden", "true");
        document.body.appendChild(canvas);

        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
        type Point = { x: number; y: number };
        let pointer: Point | null = null;
        let position: Point | null = null;
        let pending: HTMLImageElement | null = null;
        let ready = false;
        let frame = 0;
        let lastTime = 0;

        const tick = (time: number) => {
            frame = 0;
            if (!pointer || !ready) return;
            const dt = lastTime ? Math.min(time - lastTime, 32) : 16;
            lastTime = time;
            const lag = reduced.matches ? 0 : Math.exp(-dt / 85);
            const dx = (pointer.x - (position?.x ?? pointer.x)) * lag;
            const dy = (pointer.y - (position?.y ?? pointer.y)) * lag;
            const moving = Math.hypot(dx, dy) > 0.3;
            position = moving ? { x: pointer.x - dx, y: pointer.y - dy } : pointer;
            canvas.style.translate = `${position.x}px ${position.y}px`;
            const sliding = renderer.draw(-padding * Math.tanh(dx / 175),
                -padding * Math.tanh(dy / 175), time);
            canvas.dataset.visible = "true";
            if (moving || sliding) schedule();
        };

        function schedule() {
            if (ready && pointer && !frame) frame = requestAnimationFrame(tick);
        }

        function move(event: PointerEvent) {
            if (event.pointerType === "touch") return;
            pointer = { x: event.clientX, y: event.clientY };
            schedule();
        }

        function hide() {
            pointer = null;
            position = null;
            canvas.dataset.visible = "false";
        }

        setSource.current = (url) => {
            if (pending) pending.onload = pending.onerror = null;
            pending = null;
            if (!url) {
                ready = false;
                position = null;
                canvas.dataset.visible = "false";
                return;
            }

            const image = new Image();
            pending = image;
            image.onload = () => {
                pending = null;
                renderer.slideTo(image, canvas.dataset.visible === "true" && !reduced.matches);
                ready = true;
                schedule();
            };
            image.onerror = () => setSource.current?.(null);
            image.src = url;
        };

        window.addEventListener("pointermove", move, { passive: true });
        document.addEventListener("pointerleave", hide);
        window.addEventListener("blur", hide);
        return () => {
            setSource.current?.(null);
            setSource.current = null;
            cancelAnimationFrame(frame);
            window.removeEventListener("pointermove", move);
            document.removeEventListener("pointerleave", hide);
            window.removeEventListener("blur", hide);
            canvas.remove();
            canvasRef.current = null;
        };
    }, []);

    useEffect(() => {
        if (canvasRef.current) canvasRef.current.className = cn(s.frame, className);
    }, [className]);

    useEffect(() => {
        setSource.current?.(visible ? src : null);
    }, [src, visible]);

    return null;
}
