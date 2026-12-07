export function getRandomItems<T>(array: T[], itemsCount: number = 1): T[] {
    if (array.length === 0 || itemsCount <= 0) {
        return [];
    }

    const shuffled = [...array];

    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const temp = shuffled[i]!;
        shuffled[i] = shuffled[j]!;
        shuffled[j] = temp;
    }

    return shuffled.slice(0, itemsCount);
}

/**
 * Strips the currency symbol and any other non-numeric characters and returns the value as a number.
 * Example: "€19.99" -> 19.99. Assumes "." as the decimal separator.
 */
export function removeCurrency(text: string): number {
    return Number(text.replace(/[^\d.-]/g, ""));
}