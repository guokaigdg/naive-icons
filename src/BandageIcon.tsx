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

<g transform="rotate(42 24 24)">
<path d="M15 12C15 0 33 0 33 12V36C33 48 15 48 15 36Z" fill="#FAEDCD"/>
<rect x="17" y="17" width="14" height="14" rx="3" fill="#E76F51" stroke="none"/>
<circle cx="24" cy="9" r="1.45" fill="#8B5E3C" stroke="none"/>
<circle cx="21" cy="13" r="1.45" fill="#8B5E3C" stroke="none"/>
<circle cx="27" cy="13" r="1.45" fill="#8B5E3C" stroke="none"/>
<circle cx="21" cy="35" r="1.45" fill="#8B5E3C" stroke="none"/>
<circle cx="27" cy="35" r="1.45" fill="#8B5E3C" stroke="none"/>
<circle cx="24" cy="39" r="1.45" fill="#8B5E3C" stroke="none"/>
</g>

    </svg>
  );
});

BandageIcon.displayName = 'BandageIcon';

export default BandageIcon;
