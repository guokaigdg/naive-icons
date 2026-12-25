import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const DoorIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="10" y="6" width="28" height="36" rx="2" fill="#E9C46A"/>
<path d="M11 8L28 13V37L11 41Z" fill="#8B5E3C"/>
<circle cx="22" cy="24" r="3" fill="#E9C46A" stroke="none"/>

    </svg>
  );
});

DoorIcon.displayName = 'DoorIcon';

export default DoorIcon;
