export function parseAmount(text : string) : number | null {
    const trimmed = text.trim()
    if(trimmed === "") return 0;
    const value = Number(trimmed);
    return Number.isFinite(value) && value >= 0 ? value : null;
}