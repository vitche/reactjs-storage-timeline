"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.parseTimelineBinary = exports.STORAGE_TIMELINE_MIME = void 0;
/**
 * MIME type of the `Storage.Timeline` binary format. Sent as the request's `Content-Type`,
 * it asks a node to answer with raw records instead of JSON, which is much faster for
 * large timelines (the node's JSON encoding is the slow part).
 */
exports.STORAGE_TIMELINE_MIME = "application/storage-timeline";
/** Reads a big-endian int64 as a number; exact up to 2^53, far beyond any timestamp or size. */
const readInt64 = (view, offset) => view.getInt32(offset) * 0x100000000 + view.getUint32(offset + 4);
/**
 * Parses `Storage.Timeline` binary records, the format read by
 * https://github.com/vitche/wasm_storage_timeline. Each record is:
 *
 *   int64 big-endian  payload size (8-byte timestamp + value bytes)
 *   int64 big-endian  timestamp
 *   bytes             UTF-8 value
 *
 * This is a plain TypeScript port of that WASM module's parser: it produces the same
 * records, but measured about 20 times faster on 100,000 records (no 2 MB WASM download,
 * and no per-record conversion between Go and JavaScript objects).
 */
const parseTimelineBinary = (buffer) => {
    const bytes = new Uint8Array(buffer);
    const view = new DataView(buffer);
    const decoder = new TextDecoder();
    const records = [];
    let offset = 0;
    while (offset + 16 <= bytes.length) {
        const payloadSize = readInt64(view, offset);
        const time = readInt64(view, offset + 8);
        const start = offset + 16;
        const end = start + payloadSize - 8;
        if (payloadSize < 8 || end > bytes.length) {
            throw new Error(`Malformed timeline data at byte ${offset}.`);
        }
        records.push({ time, value: decoder.decode(bytes.subarray(start, end)) });
        offset = end;
    }
    if (offset !== bytes.length) {
        throw new Error(`Malformed timeline data: ${bytes.length - offset} trailing bytes.`);
    }
    return records;
};
exports.parseTimelineBinary = parseTimelineBinary;
//# sourceMappingURL=timelineBinary.js.map