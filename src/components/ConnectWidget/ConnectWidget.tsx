import React, { useEffect, useRef, useState } from "react";
import ConnectDB from "./ConnectDB";
import SchemaComponent from "./SchemaComponent";
import TimelinesComponent from "./TimelinesComponent";
import TimelineComponent from "./TimelineComponent";
import { connect, StorageApi, TimelineValue } from "./api";

import "./index.css";

interface PropsType {
  className?: string | undefined
  /** How long a request may take before it is cancelled, in milliseconds. Default: 60,000. */
  timeoutMs?: number
}

interface Pending {
  controller: AbortController
  timedOut: boolean
}

const StorageTimelineWidget = ({ className, timeoutMs = 60000 }: PropsType) => {
  const [step, setStep] = useState(0);

  const [urlDb, setUrlDb] = useState("");
  const [api, setApi] = useState<StorageApi | null>(null);
  const [schemas, setSchemas] = useState<string[]>([]);
  const [currentSchema, setCurrentSchema] = useState("");
  const [timeLines, setTimeLines] = useState<string[]>([]);
  const [currentTimeLine, setCurrentTimeLine] = useState("");
  const [values, setValues] = useState<TimelineValue[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState("");

  const pending = useRef<Pending | null>(null);

  const cancel = () => pending.current?.controller.abort();

  // Leaving a step (e.g. with the back arrow) or unmounting drops the request in flight.
  useEffect(() => {
    setError("");
    cancel();
  }, [step]);
  useEffect(() => cancel, []);

  const reportError = (error: unknown) => {
    console.log(error);
    setError(error instanceof Error ? error.message : String(error));
  };

  /**
   * Runs one request with a loading message, a timeout and cancellation.
   * Resolves to undefined when the request failed, timed out or was cancelled.
   */
  const run = async <T,>(message: string, request: (signal: AbortSignal) => Promise<T>) => {
    cancel();
    const current: Pending = { controller: new AbortController(), timedOut: false };
    pending.current = current;
    const timer = setTimeout(() => {
      current.timedOut = true;
      current.controller.abort();
    }, timeoutMs);
    setError("");
    setLoading(message);
    try {
      return await request(current.controller.signal);
    } catch (error) {
      if (current.timedOut) {
        reportError(`The server did not answer within ${Math.round(timeoutMs / 1000)} s.`);
      } else if (!current.controller.signal.aborted) {
        reportError(error);
      }
      return undefined;
    } finally {
      clearTimeout(timer);
      // A newer request may have replaced this one; leave its state alone.
      if (pending.current === current) {
        pending.current = null;
        setLoading("");
      }
    }
  };

  const getSchema = async () => {
    if (!urlDb || loading) return;
    const res = await run("Connecting…", (signal) => connect(urlDb, signal));
    if (!res) return;
    setApi(res.api);
    setSchemas(res.schemas);
    setStep(1);
  };

  const getListTimeLines = async (schema: string) => {
    if (!api || !schema || loading) return;
    const res = await run(`Loading the timelines of ${schema}…`, (signal) =>
      api.listTimeLines(schema, signal)
    );
    if (!res) return;
    setCurrentSchema(schema);
    setTimeLines(res);
    setStep(2);
  };

  const getTimeLine = async (timeLine: string, format: string = "string") => {
    if (!api || !currentSchema || !timeLine || loading) return;
    const res = await run(`Loading the values of ${timeLine}…`, (signal) =>
      api.getTimeLine(currentSchema, timeLine, format, signal)
    );
    if (!res) return;
    setCurrentTimeLine(timeLine);
    setValues(Array.isArray(res) ? res : []);
    setStep(3);
  };

  return (
    <div className={`main-widget ${className ?? ""}`} aria-busy={loading ? true : undefined}>
      {step === 0 && <ConnectDB urlDb={urlDb} setUrlDb={setUrlDb} getSchema={getSchema}/>}
      {step === 1 && <SchemaComponent schemas={schemas} setStep={setStep} getListTimeLines={getListTimeLines}/>}
      {step === 2 && <TimelinesComponent setStep={setStep} timeLines={timeLines} getTimeLine={getTimeLine}/>}
      {step === 3 && <TimelineComponent setStep={setStep} timeLine={currentTimeLine} values={values}/>}
      {loading && (
        <div className="widget-loading" role="status">
          <span className="widget-spinner" aria-hidden="true" />
          <span className="widget-loading-text">{loading}</span>
          <button type="button" className="widget-secondary-button" onClick={cancel}>
            Cancel
          </button>
        </div>
      )}
      {error && <div className="widget-alert" role="alert">{error}</div>}
    </div>
  );
};

export default StorageTimelineWidget;
