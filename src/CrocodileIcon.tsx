import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const CrocodileIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M6 30C5 22 6 10 15 10Q22 10 23 19Q29 20 36 18Q43 16 42 24L41 30Q40 37 32 37H16Q8 37 6 30Z" fill="#588157"/>
<circle cx="15" cy="19" r="4.5" fill="#FAEDCD" stroke="none"/>
<circle cx="16" cy="19" r="2.4" fill="#2A2A2A" stroke="none"/>
<circle cx="35" cy="23" r="1.8" fill="#2A2A2A" stroke="none"/>
<path d="M17 28L21 34L25 28L30 34L34 28Z" fill="#FAEDCD" stroke="none"/>
<path d="M13 26Q21 30 41 27" fill="none" strokeWidth={sw(3)}/>

    </svg>
  );
});

CrocodileIcon.displayName = 'CrocodileIcon';

export default CrocodileIcon;
