import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const CoolIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<circle cx="24" cy="24" r="18" fill="#E9C46A"/>
<path d="M8 17H40Q40 29 30 26Q27 26 24 21Q22 27 17 27Q9 27 8 17Z" fill="#2A2A2A" stroke="none"/>
<path d="M14 21L17 20M30 21H33" fill="none" stroke="#FAEDCD" strokeWidth={sw(2)}/>
<path d="M21 32Q27 34 31 29" fill="none" strokeWidth={sw(3)}/>

    </svg>
  );
});

CoolIcon.displayName = 'CoolIcon';

export default CoolIcon;
