/**
 * Clients for the two `Storage.Timeline` HTTP APIs the widget can talk to.
 *
 * - Cloud function API: every request goes to the entered URL, with query parameters
 *   (e.g. https://europe-west1-hype-dev.cloudfunctions.net/storage-timeline).
 * - Node API: a standalone `Storage.Timeline` node with one path per method
 *   (`/storage/list`, `/schema/list`, `/timeline/all/strings`, `/timeline/all/numbers`).
 */
export interface TimelineValue {
    time: string | number;
    value: any;
}
export interface StorageApi {
    listSchemas(signal?: AbortSignal): Promise<string[]>;
    listTimeLines(schema: string, signal?: AbortSignal): Promise<string[]>;
    getTimeLine(schema: string, timeLine: string, format: string, signal?: AbortSignal): Promise<TimelineValue[]>;
}
/**
 * Works out which API the server at `url` speaks and returns a client for it,
 * together with the schema list fetched while probing.
 */
export declare const connect: (url: string, signal?: AbortSignal) => Promise<{
    api: StorageApi;
    schemas: string[];
}>;
