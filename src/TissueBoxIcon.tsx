import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const TissueBoxIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M8 20H40V39H8Z" fill="#2A9D8F"/>
<path d="M18 23L13 11Q20 7 25 11L34 7L30 23Z" fill="#FAEDCD"/>
<path d="M15 24H33" fill="none" strokeWidth={sw(3)}/>
<circle cx="18" cy="31" r="3" fill="#FAEDCD" stroke="none"/>

    </svg>
  );
});

TissueBoxIcon.displayName = 'TissueBoxIcon';

export default TissueBoxIcon;
