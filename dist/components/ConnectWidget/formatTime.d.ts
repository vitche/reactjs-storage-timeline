/**
 * Turns a timeline time index into a readable local date and time.
 * Accepts epoch milliseconds or seconds (as numbers or numeric strings) and date strings;
 * anything else is returned unchanged.
 */
export declare const formatTime: (time: string | number | null | undefined) => string;
