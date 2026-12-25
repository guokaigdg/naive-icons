import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const TvRemoteIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<g transform="rotate(24 24 24)">
<rect x="15" y="7" width="18" height="34" rx="5" fill="#264653"/>
<circle cx="20" cy="13" r="3" fill="#E76F51" stroke="none"/>
<circle cx="28" cy="13" r="2" fill="#FAEDCD" stroke="none"/>
<circle cx="20" cy="29" r="2" fill="#FAEDCD" stroke="none"/>
<circle cx="28" cy="29" r="2" fill="#FAEDCD" stroke="none"/>
<circle cx="20" cy="35" r="2" fill="#FAEDCD" stroke="none"/>
<circle cx="28" cy="35" r="2" fill="#FAEDCD" stroke="none"/>
<circle cx="24" cy="21" r="6" fill="#2A9D8F" stroke="none"/>
</g>

    </svg>
  );
});

TvRemoteIcon.displayName = 'TvRemoteIcon';

export default TvRemoteIcon;
