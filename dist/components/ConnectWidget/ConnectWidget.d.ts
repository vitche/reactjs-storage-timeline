import React from "react";
import "./index.css";
interface PropsType {
    className?: string | undefined;
    /** How long a request may take before it is cancelled, in milliseconds. Default: 60 000. */
    timeoutMs?: number;
}
declare const StorageTimelineWidget: ({ className, timeoutMs }: PropsType) => React.JSX.Element;
export default StorageTimelineWidget;
