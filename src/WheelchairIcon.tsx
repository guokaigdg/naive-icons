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

<circle cx="30" cy="30" r="8.5" fill="#264653"/>
<circle cx="30" cy="30" r="2.6" fill="#FAEDCD" stroke="none"/>
<path d="M30 23.5v3.5M25 30h3.5M30 35.5v3" stroke="#FAEDCD" strokeWidth={sw(2)}/>
<path d="M16 10v13h12" stroke="#2A9D8F" strokeWidth={sw(4.2)}/>
<path d="M16 23v12" stroke="#2A9D8F" strokeWidth={sw(3.4)}/>
<circle cx="16" cy="38" r="3.4" fill="#264653"/>

    </svg>
  );
});

WheelchairIcon.displayName = 'WheelchairIcon';

export default WheelchairIcon;
