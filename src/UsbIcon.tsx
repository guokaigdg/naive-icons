import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const UsbIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<g transform="rotate(32 24 24)">
<rect x="17" y="8" width="14" height="13" rx="1" fill="#FAEDCD"/>
<rect x="14" y="20" width="20" height="19" rx="5" fill="#264653"/>
<path d="M21 13V16M27 13V16" fill="none" strokeWidth={sw(3)}/>
<circle cx="24" cy="30" r="4" fill="#FAEDCD" stroke="none"/>
</g>

    </svg>
  );
});

UsbIcon.displayName = 'UsbIcon';

export default UsbIcon;
