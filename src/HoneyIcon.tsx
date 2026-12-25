import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const HoneyIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="12" y="8" width="25" height="6" rx="2" fill="#E76F51"/>
<rect x="9" y="15" width="30" height="25" rx="6" fill="#E9C46A"/>
<rect x="13" y="20" width="24" height="14" rx="3" fill="#FAEDCD" stroke="none"/>
<circle cx="24" cy="27" r="5" fill="#8B5E3C" stroke="none"/>

    </svg>
  );
});

HoneyIcon.displayName = 'HoneyIcon';

export default HoneyIcon;
