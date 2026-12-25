import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const TramIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="9" y="14" width="27" height="25" rx="5" fill="#E9C46A"/>
<path d="M23 14L16 9L24 5L31 9L24 14M14 19V30M14 39L12 42M31 39L33 42" fill="none" strokeWidth={sw(3)}/>
<rect x="13" y="18" width="19" height="12" rx="1" fill="#264653" stroke="none"/>
<path d="M23 20V28" fill="none" stroke="#FAEDCD" strokeWidth={sw(3)}/>
<circle cx="15" cy="34" r="2" fill="#2A2A2A" stroke="none"/>
<circle cx="30" cy="34" r="2" fill="#2A2A2A" stroke="none"/>

    </svg>
  );
});

TramIcon.displayName = 'TramIcon';

export default TramIcon;
