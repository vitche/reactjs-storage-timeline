"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importStar(require("react"));
const ConnectDB_1 = __importDefault(require("./ConnectDB"));
const SchemaComponent_1 = __importDefault(require("./SchemaComponent"));
const TimelinesComponent_1 = __importDefault(require("./TimelinesComponent"));
const TimelineComponent_1 = __importDefault(require("./TimelineComponent"));
const api_1 = require("./api");
require("./index.css");
const StorageTimelineWidget = ({ className, timeoutMs = 60000 }) => {
    const [step, setStep] = (0, react_1.useState)(0);
    const [urlDb, setUrlDb] = (0, react_1.useState)("");
    const [api, setApi] = (0, react_1.useState)(null);
    const [schemas, setSchemas] = (0, react_1.useState)([]);
    const [currentSchema, setCurrentSchema] = (0, react_1.useState)("");
    const [timeLines, setTimeLines] = (0, react_1.useState)([]);
    const [currentTimeLine, setCurrentTimeLine] = (0, react_1.useState)("");
    const [values, setValues] = (0, react_1.useState)([]);
    const [error, setError] = (0, react_1.useState)("");
    const [loading, setLoading] = (0, react_1.useState)("");
    const pending = (0, react_1.useRef)(null);
    const cancel = () => { var _a; return (_a = pending.current) === null || _a === void 0 ? void 0 : _a.controller.abort(); };
    // Leaving a step (e.g. with the back arrow) or unmounting drops the request in flight.
    (0, react_1.useEffect)(() => {
        setError("");
        cancel();
    }, [step]);
    (0, react_1.useEffect)(() => cancel, []);
    const reportError = (error) => {
        console.log(error);
        setError(error instanceof Error ? error.message : String(error));
    };
    /**
     * Runs one request with a loading message, a timeout and cancellation.
     * Resolves to undefined when the request failed, timed out or was cancelled.
     */
    const run = (message, request) => __awaiter(void 0, void 0, void 0, function* () {
        cancel();
        const current = { controller: new AbortController(), timedOut: false };
        pending.current = current;
        const timer = setTimeout(() => {
            current.timedOut = true;
            current.controller.abort();
        }, timeoutMs);
        setError("");
        setLoading(message);
        try {
            return yield request(current.controller.signal);
        }
        catch (error) {
            if (current.timedOut) {
                reportError(`The server did not answer within ${Math.round(timeoutMs / 1000)} s.`);
            }
            else if (!current.controller.signal.aborted) {
                reportError(error);
            }
            return undefined;
        }
        finally {
            clearTimeout(timer);
            // A newer request may have replaced this one; leave its state alone.
            if (pending.current === current) {
                pending.current = null;
                setLoading("");
            }
        }
    });
    const getSchema = () => __awaiter(void 0, void 0, void 0, function* () {
        if (!urlDb || loading)
            return;
        const res = yield run("Connecting…", (signal) => (0, api_1.connect)(urlDb, signal));
        if (!res)
            return;
        setApi(res.api);
        setSchemas(res.schemas);
        setStep(1);
    });
    const getListTimeLines = (schema) => __awaiter(void 0, void 0, void 0, function* () {
        if (!api || !schema || loading)
            return;
        const res = yield run(`Loading the timelines of ${schema}…`, (signal) => api.listTimeLines(schema, signal));
        if (!res)
            return;
        setCurrentSchema(schema);
        setTimeLines(res);
        setStep(2);
    });
    const getTimeLine = (timeLine_1, ...args_1) => __awaiter(void 0, [timeLine_1, ...args_1], void 0, function* (timeLine, format = "string") {
        if (!api || !currentSchema || !timeLine || loading)
            return;
        const res = yield run(`Loading the values of ${timeLine}…`, (signal) => api.getTimeLine(currentSchema, timeLine, format, signal));
        if (!res)
            return;
        setCurrentTimeLine(timeLine);
        setValues(Array.isArray(res) ? res : []);
        setStep(3);
    });
    return (react_1.default.createElement("div", { className: `main-widget ${className !== null && className !== void 0 ? className : ""}`, "aria-busy": loading ? true : undefined },
        step === 0 && react_1.default.createElement(ConnectDB_1.default, { urlDb: urlDb, setUrlDb: setUrlDb, getSchema: getSchema }),
        step === 1 && react_1.default.createElement(SchemaComponent_1.default, { schemas: schemas, setStep: setStep, getListTimeLines: getListTimeLines }),
        step === 2 && react_1.default.createElement(TimelinesComponent_1.default, { setStep: setStep, timeLines: timeLines, getTimeLine: getTimeLine }),
        step === 3 && react_1.default.createElement(TimelineComponent_1.default, { setStep: setStep, timeLine: currentTimeLine, values: values }),
        loading && (react_1.default.createElement("div", { className: "widget-loading", role: "status" },
            react_1.default.createElement("span", { className: "widget-spinner", "aria-hidden": "true" }),
            react_1.default.createElement("span", { className: "widget-loading-text" }, loading),
            react_1.default.createElement("button", { type: "button", className: "widget-secondary-button", onClick: cancel }, "Cancel"))),
        error && react_1.default.createElement("div", { className: "widget-alert", role: "alert" }, error)));
};
exports.default = StorageTimelineWidget;
//# sourceMappingURL=ConnectWidget.js.map