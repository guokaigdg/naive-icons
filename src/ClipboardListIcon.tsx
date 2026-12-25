import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ClipboardListIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="10" y="8" width="28" height="34" rx="4" fill="#FAEDCD"/>
<rect x="16" y="6" width="16" height="9" rx="4" fill="#E76F51"/>
<path d="M15 20L17 22L20 18M15 30L17 32L20 28" fill="none" stroke="#2A9D8F" strokeWidth={sw(3)}/>
<path d="M25 21H33M25 31H33" fill="none" strokeWidth={sw(3)}/>

    </svg>
  );
});

ClipboardListIcon.displayName = 'ClipboardListIcon';

export default ClipboardListIcon;
