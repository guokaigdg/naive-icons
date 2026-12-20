import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const CryIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<circle cx="24" cy="24" r="16" fill="#F4A6A4"/>
<circle cx="18" cy="21" r="1.7" fill="#2A2A2A" stroke="none"/>
<circle cx="30" cy="21" r="1.7" fill="#2A2A2A" stroke="none"/>
<path d="M17 32 C20 36 28 36 31 32" stroke={props.color ?? '#2A2A2A'} strokeWidth={sw(3)} fill="none"/>
<path d="M13 26 C11 30 12 34 14 34 C16 34 17 30 15 26 Z" fill="#2A9D8F" stroke="none"/>
<path d="M35 26 C37 30 36 34 34 34 C32 34 31 30 33 26 Z" fill="#2A9D8F" stroke="none"/>

    </svg>
  );
});

CryIcon.displayName = 'CryIcon';

export default CryIcon;
