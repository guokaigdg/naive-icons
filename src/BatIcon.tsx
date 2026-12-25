import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const BatIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<circle cx="24" cy="20" r="14" fill="#E9C46A" stroke="none"/>
<path d="M5 26Q6 17 14 14Q15 21 20 21L19 15L24 19L29 15L28 21Q33 21 34 14Q42 17 43 26Q35 24 35 31Q28 28 24 38Q20 28 13 31Q13 24 5 26Z" fill="#264653"/>
<circle cx="21" cy="24" r="1.8" fill="#FAEDCD" stroke="none"/>
<circle cx="27" cy="24" r="1.8" fill="#FAEDCD" stroke="none"/>

    </svg>
  );
});

BatIcon.displayName = 'BatIcon';

export default BatIcon;
