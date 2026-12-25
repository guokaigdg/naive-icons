import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const BedIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M7 40V10M41 39V26" fill="none" strokeWidth={sw(4)}/>
<rect x="8" y="14" width="12" height="11" rx="4" fill="#FAEDCD"/>
<path d="M20 25V17H34Q41 17 41 25Z" fill="#2A9D8F"/>
<rect x="6" y="25" width="35" height="9" rx="2" fill="#E9C46A"/>

    </svg>
  );
});

BedIcon.displayName = 'BedIcon';

export default BedIcon;
