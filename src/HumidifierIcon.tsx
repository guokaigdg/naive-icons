import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const HumidifierIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M17 16C11 12 21 10 16 6M28 16C22 12 32 10 28 6" fill="none" stroke="#2A9D8F" strokeWidth={sw(3)}/>
<path d="M12 20Q23 17 36 20Q43 28 38 39Q23 43 10 39Q5 28 12 20Z" fill="#2A9D8F"/>
<path d="M13 34Q24 37 35 34" fill="none" stroke="#FAEDCD" strokeWidth={sw(3)}/>
<path d="M24 22C22 25 17 31 24 31C31 31 26 25 24 22Z" fill="#FFFFFF" stroke="none"/>

    </svg>
  );
});

HumidifierIcon.displayName = 'HumidifierIcon';

export default HumidifierIcon;
