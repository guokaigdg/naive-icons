import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ColanderIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M6 19H42" fill="none" strokeWidth={sw(5)}/>
<path d="M10 20H38Q37 36 26 36H21Q10 35 10 20Z" fill="#2A9D8F"/>
<circle cx="17" cy="24" r="2" fill="#2A2A2A" stroke="none"/>
<circle cx="24" cy="24" r="2" fill="#2A2A2A" stroke="none"/>
<circle cx="31" cy="24" r="2" fill="#2A2A2A" stroke="none"/>
<circle cx="21" cy="30" r="2" fill="#2A2A2A" stroke="none"/>
<circle cx="27" cy="30" r="2" fill="#2A2A2A" stroke="none"/>
<path d="M17 40H31" fill="none" stroke="#264653" strokeWidth={sw(4)}/>

    </svg>
  );
});

ColanderIcon.displayName = 'ColanderIcon';

export default ColanderIcon;
