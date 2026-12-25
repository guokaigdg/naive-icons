import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const AudioLinesIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
  const labelled = Boolean(props.title || props['aria-label'] || props['aria-labelledby'] || props.role);
  const sw = scaledStroke(props.strokeWidth);
  return (
    <svg
      ref={ref}
      viewBox="0 0 48 48"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      role={props.title ? 'img' : undefined}
      aria-hidden={labelled ? undefined : true}
      {...normalizeIconProps(props)}
    >
      {props.title ? <title>{props.title}</title> : null}

<path d="M7 19V29M23 10V38M39 19V29" fill="none" stroke="#2A9D8F" strokeWidth={sw(4)}/>
<path d="M15 13V35M31 15V33" fill="none" stroke="#264653" strokeWidth={sw(5)}/>

    </svg>
  );
});

AudioLinesIcon.displayName = 'AudioLinesIcon';

export default AudioLinesIcon;
