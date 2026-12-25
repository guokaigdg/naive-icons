import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SquidIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M15 27Q16 39 7 38M21 30L20 40M27 30L28 40M33 27Q32 39 41 38" fill="none" stroke="#E76F51" strokeWidth={sw(4)}/>
<path d="M13 23Q4 23 11 16Q17 8 24 6Q31 8 37 16Q44 23 35 23Q35 33 24 33Q13 33 13 23Z" fill="#F4A6A4"/>
<circle cx="19" cy="23" r="2.2" fill="#2A2A2A" stroke="none"/>
<circle cx="29" cy="23" r="2.2" fill="#2A2A2A" stroke="none"/>
<path d="M20 15L23 12" fill="none" stroke="#FAEDCD" strokeWidth={sw(3)}/>

    </svg>
  );
});

SquidIcon.displayName = 'SquidIcon';

export default SquidIcon;
