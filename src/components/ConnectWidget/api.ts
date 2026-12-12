/**
 * Clients for the two `Storage.Timeline` HTTP APIs the widget can talk to.
 *
 * - Cloud function API: every request goes to the entered URL, with query parameters
 *   (e.g. https://europe-west1-hype-dev.cloudfunctions.net/storage-timeline).
 * - Node API: a standalone `Storage.Timeline` node with one path per method
 *   (`/storage/list`, `/schema/list`, `/timeline/all/strings`, `/timeline/all/numbers`).
 */

import { parseTimelineBinary, STORAGE_TIMELINE_MIME } from "./timelineBinary";

export interface TimelineValue {
  time: string | number
  value: any
}

export interface StorageApi {
  listSchemas(signal?: AbortSignal): Promise<string[]>
  listTimeLines(schema: string, signal?: AbortSignal): Promise<string[]>
  getTimeLine(schema: string, timeLine: string, format: string, signal?: AbortSignal): Promise<TimelineValue[]>
}

const q = encodeURIComponent;

const request = async (
  url: string,
  signal?: AbortSignal,
  headers?: Record<string, string>
): Promise<Response> => {
  let response: Response;
  try {
    response = await fetch(url, { method: "GET", signal, headers });
  } catch (error) {
    // A cancelled or timed-out request is reported by the caller, not here.
    if (signal?.aborted) throw error;
    // Browsers hide the reason (offline, CORS, untrusted certificate) from scripts.
    throw new Error(
      `Could not reach ${url}. If the server uses a self-signed certificate, ` +
        `open it in the browser once and accept the certificate, then try again.`
    );
  }
  if (!response.ok) {
    throw new Error(`Request failed: ${response.status} ${response.statusText} (${url})`);
  }
  return response;
};

const getJson = async (url: string, signal?: AbortSignal): Promise<any> =>
  (await request(url, signal)).json();

/**
 * Loads timeline values in the `Storage.Timeline` binary format, which a node produces far
 * faster than JSON (measured: a 64 MB timeline in 18 s, where JSON took minutes).
 * Falls back to JSON when the server ignores the request for binary data.
 */
const getTimelineValues = async (url: string, signal?: AbortSignal): Promise<TimelineValue[]> => {
  const response = await request(url, signal, { "Content-Type": STORAGE_TIMELINE_MIME });
  const type = response.headers.get("Content-Type") ?? "";
  if (type.startsWith(STORAGE_TIMELINE_MIME)) {
    return parseTimelineBinary(await response.arrayBuffer());
  }
  return response.json();
};

const cloudFunctionApi = (baseUrl: string): StorageApi => ({
  listSchemas: (signal) => getJson(baseUrl, signal),
  listTimeLines: (schema, signal) => getJson(`${baseUrl}?schema=${q(schema)}/`, signal),
  getTimeLine: (schema, timeLine, format, signal) =>
    getJson(`${baseUrl}?schema=${q(schema)}&timeLine=${q(timeLine)}&format=${q(format)}`, signal),
});

const nodeApi = (baseUrl: string): StorageApi => ({
  listSchemas: (signal) => getJson(`${baseUrl}/storage/list`, signal),
  listTimeLines: (schema, signal) => getJson(`${baseUrl}/schema/list?schema=${q(schema)}`, signal),
  getTimeLine: (schema, timeLine, format, signal) => {
    const query = `?schema=${q(schema)}&timeLine=${q(timeLine)}`;
    // Binary records carry UTF-8 values, so they are used for string timelines only.
    return format === "number"
      ? getJson(`${baseUrl}/timeline/all/numbers${query}`, signal)
      : getTimelineValues(`${baseUrl}/timeline/all/strings${query}`, signal);
  },
});

/**
 * Works out which API the server at `url` speaks and returns a client for it,
 * together with the schema list fetched while probing.
 */
export const connect = async (
  url: string,
  signal?: AbortSignal
): Promise<{ api: StorageApi; schemas: string[] }> => {
  const trimmed = url.trim();

  // The cloud function API answers on the entered URL with a JSON list of schemas.
  try {
    const schemas = await getJson(trimmed, signal);
    if (Array.isArray(schemas)) {
      return { api: cloudFunctionApi(trimmed), schemas };
    }
  } catch (error) {
    if (signal?.aborted) throw error;
    // Not JSON (a node serves its HTML help page here) or unreachable: try the node API.
  }

  // Accept the node's root URL with or without a trailing slash, or its `/storage/list` URL.
  const nodeBase = trimmed.replace(/\/+$/, "").replace(/\/storage\/list$/, "");
  const api = nodeApi(nodeBase);
  const schemas = await api.listSchemas(signal);
  if (!Array.isArray(schemas)) {
    throw new Error("The server did not return a list of schemas.");
  }
  return { api, schemas };
};
