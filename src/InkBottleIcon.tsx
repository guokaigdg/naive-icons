import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const InkBottleIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M16 13H32V19Q40 21 40 28V36Q40 40 35 40H13Q8 40 8 35V28Q8 21 16 19Z" fill="#264653"/>
<rect x="14" y="8" width="20" height="8" rx="2" fill="#8B5E3C"/>
<rect x="16" y="23" width="16" height="13" rx="3" fill="#FAEDCD" stroke="none"/>
<ellipse cx="24" cy="30" rx="3" ry="4" fill="#2A9D8F" stroke="none"/>

    </svg>
  );
});

InkBottleIcon.displayName = 'InkBottleIcon';

export default InkBottleIcon;
