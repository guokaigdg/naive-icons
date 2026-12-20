import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const HardDriveIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="6" y="14" width="36" height="20" rx="4" fill="#264653"/>
<rect x="9" y="17" width="30" height="6" rx="2" fill="#FAEDCD" stroke="none"/>
<rect x="9" y="25" width="22" height="6" rx="2" fill="#2A9D8F" stroke="none"/>
<circle cx="37" cy="28" r="1.8" fill="#588157" stroke="none"/>

    </svg>
  );
});

HardDriveIcon.displayName = 'HardDriveIcon';

export default HardDriveIcon;
