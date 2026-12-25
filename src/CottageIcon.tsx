import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const CottageIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M10 23L24 11L38 23V41H10Z" fill="#E9C46A"/>
<path d="M6 24Q10 16 24 7Q37 15 42 24Z" fill="#8B5E3C"/>
<rect x="15" y="25" width="9" height="16" rx="3" fill="#264653" stroke="none"/>
<rect x="27" y="26" width="8" height="7" rx="2" fill="#2A9D8F" stroke="none"/>

    </svg>
  );
});

CottageIcon.displayName = 'CottageIcon';

export default CottageIcon;
