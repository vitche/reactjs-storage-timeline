"use strict";
/**
 * Clients for the two `Storage.Timeline` HTTP APIs the widget can talk to.
 *
 * - Cloud function API: every request goes to the entered URL, with query parameters
 *   (e.g. https://europe-west1-hype-dev.cloudfunctions.net/storage-timeline).
 * - Node API: a standalone `Storage.Timeline` node with one path per method
 *   (`/storage/list`, `/schema/list`, `/timeline/all/strings`, `/timeline/all/numbers`).
 */
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.connect = void 0;
const q = encodeURIComponent;
const getJson = (url, signal) => __awaiter(void 0, void 0, void 0, function* () {
    let response;
    try {
        response = yield fetch(url, { method: "GET", signal });
    }
    catch (error) {
        // A cancelled or timed-out request is reported by the caller, not here.
        if (signal === null || signal === void 0 ? void 0 : signal.aborted)
            throw error;
        // Browsers hide the reason (offline, CORS, untrusted certificate) from scripts.
        throw new Error(`Could not reach ${url}. If the server uses a self-signed certificate, ` +
            `open it in the browser once and accept the certificate, then try again.`);
    }
    if (!response.ok) {
        throw new Error(`Request failed: ${response.status} ${response.statusText} (${url})`);
    }
    return response.json();
});
const cloudFunctionApi = (baseUrl) => ({
    listSchemas: (signal) => getJson(baseUrl, signal),
    listTimeLines: (schema, signal) => getJson(`${baseUrl}?schema=${q(schema)}/`, signal),
    getTimeLine: (schema, timeLine, format, signal) => getJson(`${baseUrl}?schema=${q(schema)}&timeLine=${q(timeLine)}&format=${q(format)}`, signal),
});
const nodeApi = (baseUrl) => ({
    listSchemas: (signal) => getJson(`${baseUrl}/storage/list`, signal),
    listTimeLines: (schema, signal) => getJson(`${baseUrl}/schema/list?schema=${q(schema)}`, signal),
    getTimeLine: (schema, timeLine, format, signal) => getJson(`${baseUrl}/timeline/all/${format === "number" ? "numbers" : "strings"}` +
        `?schema=${q(schema)}&timeLine=${q(timeLine)}`, signal),
});
/**
 * Works out which API the server at `url` speaks and returns a client for it,
 * together with the schema list fetched while probing.
 */
const connect = (url, signal) => __awaiter(void 0, void 0, void 0, function* () {
    const trimmed = url.trim();
    // The cloud function API answers on the entered URL with a JSON list of schemas.
    try {
        const schemas = yield getJson(trimmed, signal);
        if (Array.isArray(schemas)) {
            return { api: cloudFunctionApi(trimmed), schemas };
        }
    }
    catch (error) {
        if (signal === null || signal === void 0 ? void 0 : signal.aborted)
            throw error;
        // Not JSON (a node serves its HTML help page here) or unreachable: try the node API.
    }
    // Accept the node's root URL with or without a trailing slash, or its `/storage/list` URL.
    const nodeBase = trimmed.replace(/\/+$/, "").replace(/\/storage\/list$/, "");
    const api = nodeApi(nodeBase);
    const schemas = yield api.listSchemas(signal);
    if (!Array.isArray(schemas)) {
        throw new Error("The server did not return a list of schemas.");
    }
    return { api, schemas };
});
exports.connect = connect;
//# sourceMappingURL=api.js.map