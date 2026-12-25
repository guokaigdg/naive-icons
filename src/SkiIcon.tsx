import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SkiIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M8 13Q5 6 10 6Q15 5 17 12L35 38L29 42Z" fill="#E76F51"/>
<path d="M40 13Q43 6 38 6Q33 5 31 12L13 38L19 42Z" fill="#2A9D8F"/>
<path d="M13 16L18 13M30 13L35 16" fill="none" stroke="#FAEDCD" strokeWidth={sw(3)}/>
<path d="M24 25L29 18" fill="none" stroke="#264653" strokeWidth={sw(3.5)}/>

    </svg>
  );
});

SkiIcon.displayName = 'SkiIcon';

export default SkiIcon;
