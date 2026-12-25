import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const WheelchairIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M7 7H13L16 24H33L38 36H42" fill="none" strokeWidth={sw(4)}/>
<circle cx="17" cy="30" r="11" fill="#2A9D8F"/>
<circle cx="17" cy="30" r="6.6" fill="#FAEDCD" stroke="none"/>
<circle cx="17" cy="30" r="2.3" fill="#2A2A2A" stroke="none"/>
<circle cx="34" cy="37" r="4" fill="#E76F51" strokeWidth={sw(2.6)}/>
<path d="M15 17H28V23" fill="none" strokeWidth={sw(3.5)}/>

    </svg>
  );
});

WheelchairIcon.displayName = 'WheelchairIcon';

export default WheelchairIcon;
