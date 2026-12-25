import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const WebcamIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M13 36H35M18 34L24 28L30 34" fill="none" strokeWidth={sw(4)}/>
<circle cx="24" cy="20" r="13" fill="#2A9D8F"/>
<circle cx="24" cy="20" r="7" fill="#264653"/>
<circle cx="22" cy="20" r="3" fill="#FAEDCD" stroke="none"/>
<rect x="10" y="36" width="28" height="6" rx="2" fill="#264653"/>

    </svg>
  );
});

WebcamIcon.displayName = 'WebcamIcon';

export default WebcamIcon;
