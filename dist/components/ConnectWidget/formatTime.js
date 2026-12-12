"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.formatTime = void 0;
/**
 * Turns a timeline time index into a readable local date and time.
 * Accepts epoch milliseconds or seconds (as numbers or numeric strings) and date strings;
 * anything else is returned unchanged.
 */
const formatTime = (time) => {
    if (time === null || time === undefined || time === "")
        return "";
    const numeric = typeof time === "number" ? time : /^\s*\d+(\.\d+)?\s*$/.test(time) ? Number(time) : NaN;
    let date;
    if (!isNaN(numeric)) {
        // Below 1e11 the value can only be seconds: in milliseconds it would be before March 1973.
        date = new Date(numeric < 1e11 ? numeric * 1000 : numeric);
    }
    else {
        date = new Date(time);
    }
    if (isNaN(date.getTime()))
        return String(time);
    return date.toLocaleString(undefined, {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
    });
};
exports.formatTime = formatTime;
//# sourceMappingURL=formatTime.js.map