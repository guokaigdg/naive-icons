import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const BandageIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="6" y="18" width="36" height="12" rx="6" fill="#F4A6A4"/>
<rect x="18" y="18" width="12" height="12" fill="#FAEDCD" stroke="none"/>
<circle cx="21" cy="21" r="1.1" fill="#8B5E3C" stroke="none"/>
<circle cx="27" cy="21" r="1.1" fill="#8B5E3C" stroke="none"/>
<circle cx="21" cy="27" r="1.1" fill="#8B5E3C" stroke="none"/>
<circle cx="27" cy="27" r="1.1" fill="#8B5E3C" stroke="none"/>

    </svg>
  );
});

BandageIcon.displayName = 'BandageIcon';

export default BandageIcon;
