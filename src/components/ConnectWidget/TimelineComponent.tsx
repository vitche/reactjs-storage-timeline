import React, { useEffect, useState } from 'react'
import BackArrow from '../BackArrow'
import { TimelineValue } from './api'
import { formatTime } from './formatTime'

/** How many values are rendered at a time; long timelines grow with "Show more". */
const PAGE_SIZE = 100

interface PropsType {
  setStep: React.Dispatch<React.SetStateAction<number>>
  timeLine: string
  values: TimelineValue[]
}

const displayValue = (value: unknown): string =>
  typeof value === 'string' ? value : JSON.stringify(value)

const TimelineComponent = ({setStep, timeLine, values}: PropsType) => {
  const [shown, setShown] = useState(PAGE_SIZE)

  useEffect(() => setShown(PAGE_SIZE), [values])

  const remaining = values.length - shown

  return (
    <div className="widget-cont">
          <div className="components-header">
            <BackArrow
              className={"back-button"}
              onClick={() => setStep((prev) => prev - 1)}
            />
            <div className="widget-title">{timeLine}</div>
            <div className="widget-count">
              {values.length} {values.length === 1 ? 'value' : 'values'}
            </div>
          </div>
          <div className="timelines-cont">
            {values.length === 0 && <div className="data-empty">This time line has no values.</div>}
            {values.slice(0, shown).map((entry, key) => (
              <div className="data-row" key={key}>
                <span className="data-time" title={String(entry.time)}>{formatTime(entry.time)}</span>
                <span className="data-value">{displayValue(entry.value)}</span>
              </div>
            ))}
            {remaining > 0 && (
              <button
                type="button"
                className="widget-secondary-button show-more"
                onClick={() => setShown((prev) => prev + PAGE_SIZE)}
              >
                Show more ({remaining} remaining)
              </button>
            )}
          </div>
        </div>
  )
}

export default TimelineComponent
