import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const WhistleIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<circle cx="27" cy="25" r="12" fill="#2A9D8F"/>
<rect x="5" y="20" width="12" height="8" rx="3" fill="#264653"/>
<circle cx="27" cy="23" r="3.6" fill="#FAEDCD" stroke="none"/>
<circle cx="36" cy="13" r="3.2" stroke="#264653" strokeWidth={sw(2.6)}/>

    </svg>
  );
});

WhistleIcon.displayName = 'WhistleIcon';

export default WhistleIcon;
