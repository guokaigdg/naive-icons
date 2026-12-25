import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ZooIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M6 41V23C6 0 42 0 42 23V41H35V24C35 10 13 10 13 24V41Z" fill="#E9C46A"/>
<circle cx="16" cy="25" r="4.5" fill="#8B5E3C" strokeWidth={sw(2.6)}/>
<circle cx="32" cy="25" r="4.5" fill="#8B5E3C" strokeWidth={sw(2.6)}/>
<ellipse cx="24" cy="32" rx="10" ry="9" fill="#8B5E3C" strokeWidth={sw(2.8)}/>
<ellipse cx="24" cy="35" rx="5" ry="4" fill="#FAEDCD" stroke="none"/>
<circle cx="20" cy="30" r="1.5" fill="#2A2A2A" stroke="none"/>
<circle cx="28" cy="30" r="1.5" fill="#2A2A2A" stroke="none"/>
<ellipse cx="24" cy="34" rx="2" ry="1.6" fill="#2A2A2A" stroke="none"/>

    </svg>
  );
});

ZooIcon.displayName = 'ZooIcon';

export default ZooIcon;
