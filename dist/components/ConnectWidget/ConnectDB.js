"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importDefault(require("react"));
const ConnectDB = ({ urlDb, setUrlDb, getSchema }) => {
    return (react_1.default.createElement("div", { className: "connect-cont" },
        react_1.default.createElement("div", { className: "widget-title" }, "Connect to your database"),
        react_1.default.createElement("div", { className: "connect-row" },
            react_1.default.createElement("input", { placeholder: "Enter the database URL", type: "text", value: urlDb, onChange: (e) => setUrlDb(e.target.value) }),
            react_1.default.createElement("button", { onClick: getSchema }, "Connect"))));
};
exports.default = ConnectDB;
//# sourceMappingURL=ConnectDB.js.map