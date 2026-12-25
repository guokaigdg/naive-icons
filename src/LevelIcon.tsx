import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const LevelIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M6 14H42V34H6Z" fill="#2A9D8F"/>
<rect x="10" y="20" width="18" height="8" rx="4" fill="#E9C46A"/>
<rect x="32" y="18" width="6" height="12" rx="3" fill="#FAEDCD"/>
<circle cx="19" cy="24" r="2" fill="#2A2A2A" stroke="none"/>
<circle cx="35" cy="24" r="1.7" fill="#2A2A2A" stroke="none"/>

    </svg>
  );
});

LevelIcon.displayName = 'LevelIcon';

export default LevelIcon;
