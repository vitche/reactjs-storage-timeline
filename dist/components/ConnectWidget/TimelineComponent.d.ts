import React from 'react';
import { TimelineValue } from './api';
interface PropsType {
    setStep: React.Dispatch<React.SetStateAction<number>>;
    timeLine: string;
    values: TimelineValue[];
}
declare const TimelineComponent: ({ setStep, timeLine, values }: PropsType) => React.JSX.Element;
export default TimelineComponent;
