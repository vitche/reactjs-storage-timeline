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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importStar(require("react"));
const BackArrow_1 = __importDefault(require("../BackArrow"));
const formatTime_1 = require("./formatTime");
/** How many values are rendered at a time; long timelines grow with "Show more". */
const PAGE_SIZE = 100;
const displayValue = (value) => typeof value === 'string' ? value : JSON.stringify(value);
const TimelineComponent = ({ setStep, timeLine, values }) => {
    const [shown, setShown] = (0, react_1.useState)(PAGE_SIZE);
    (0, react_1.useEffect)(() => setShown(PAGE_SIZE), [values]);
    const remaining = values.length - shown;
    return (react_1.default.createElement("div", { className: "widget-cont" },
        react_1.default.createElement("div", { className: "components-header" },
            react_1.default.createElement(BackArrow_1.default, { className: "back-button", onClick: () => setStep((prev) => prev - 1) }),
            react_1.default.createElement("div", { className: "widget-title" }, timeLine),
            react_1.default.createElement("div", { className: "widget-count" },
                values.length,
                " ",
                values.length === 1 ? 'value' : 'values')),
        react_1.default.createElement("div", { className: "timelines-cont" },
            values.length === 0 && react_1.default.createElement("div", { className: "data-empty" }, "This time line has no values."),
            values.slice(0, shown).map((entry, key) => (react_1.default.createElement("div", { className: "data-row", key: key },
                react_1.default.createElement("span", { className: "data-time", title: String(entry.time) }, (0, formatTime_1.formatTime)(entry.time)),
                react_1.default.createElement("span", { className: "data-value" }, displayValue(entry.value))))),
            remaining > 0 && (react_1.default.createElement("button", { type: "button", className: "widget-secondary-button show-more", onClick: () => setShown((prev) => prev + PAGE_SIZE) },
                "Show more (",
                remaining,
                " remaining)")))));
};
exports.default = TimelineComponent;
//# sourceMappingURL=TimelineComponent.js.map