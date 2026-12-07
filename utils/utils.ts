/**
 * Returns a random selection of items from an array, without repeats.
 *
 * Uses the Fisher-Yates shuffle on a copy of the input, then takes the first
 * `itemsCount` elements. The original array is never modified, and each element
 * can appear at most once in the result (unless it appears multiple times in
 * the input).
 *
 * @typeParam T - Type of the elements in the array.
 * @param array - The source array to pick items from.
 * @param itemsCount - How many items to return. Defaults to `1`.
 * @returns An array of up to `itemsCount` randomly chosen items, in random order.
 * Returns an empty array if `array` is empty or `itemsCount` is `0` or negative.
 * If `itemsCount` is greater than `array.length`, all items are returned (shuffled).
 *
 * @example
 * getRandomItems([1, 2, 3, 4, 5]);       // e.g. [3]
 *
 * @example
 * getRandomItems([1, 2, 3, 4, 5], 3);    // e.g. [5, 1, 4]
 *
 * @example
 * getRandomItems([1, 2, 3], 10);         // e.g. [2, 3, 1] (capped at array length)
 *
 * @example
 * getRandomItems([], 3);                 // []
 * getRandomItems([1, 2, 3], 0);          // []
 */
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

/**
 * Returns a random integer between 1 and `max - 1` (both inclusive).
 *
 * The upper bound is exclusive: `max` itself is never returned.
 * The lower bound is always 1.
 *
 * @param max - Exclusive upper bound of the range. Must be an integer >= 2.
 * @returns A random integer in the range `[1, max - 1]`.
 * @throws {Error} If `max` is not an integer or is less than 2.
 *
 * @example
 * getRandomInRange(10); // 1, 2, ... or 9, never 10
 *
 * @example
 * getRandomInRange(2); // always 1
 *
 * @example
 * getRandomInRange(1); // throws: no valid number exists in the range
 */
export function getRandomInRange(max: number): number {
    if (!Number.isInteger(max) || max < 2) {
        throw new Error(`max must be an integer >= 2, but got ${max}`);
    }
    return Math.floor(Math.random() * (max - 1)) + 1;
}