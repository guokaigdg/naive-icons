import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const LocalhostIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="8" y="9" width="31" height="30" rx="4" fill="#264653"/>
<path d="M14 25L24 16L34 25V34H14Z" fill="#FAEDCD" stroke="none"/>
<rect x="21" y="27" width="7" height="7" rx="1" fill="#2A9D8F" stroke="none"/>
<circle cx="14" cy="14" r="2" fill="#E9C46A" stroke="none"/>
<circle cx="20" cy="14" r="2" fill="#E9C46A" stroke="none"/>

    </svg>
  );
});

LocalhostIcon.displayName = 'LocalhostIcon';

export default LocalhostIcon;
