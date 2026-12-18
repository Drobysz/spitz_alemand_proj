export const getFrameWidthValue = (width: number): string=> {
    if (width <= 520) {
        return "20%";
    } else if (width <= 920) {
        return "45%"
    }

    return "75%";
}