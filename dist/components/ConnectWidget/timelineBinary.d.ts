import type { TimelineValue } from "./api";
/**
 * MIME type of the `Storage.Timeline` binary format. Sent as the request's `Content-Type`,
 * it asks a node to answer with raw records instead of JSON, which is much faster for
 * large timelines (the node's JSON encoding is the slow part).
 */
export declare const STORAGE_TIMELINE_MIME = "application/storage-timeline";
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
export declare const parseTimelineBinary: (buffer: ArrayBuffer) => TimelineValue[];
