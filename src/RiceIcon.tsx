import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const RiceIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M8 25Q6 18 13 17Q13 10 20 12C23 5 32 10 32 14Q41 13 40 25Z" fill="#FFFFFF" strokeWidth={sw(3)}/>
<path d="M6 23Q24 26 42 23C40 43 9 43 6 23Z" fill="#2A9D8F"/>
<path d="M17 40H31" fill="none" strokeWidth={sw(3)}/>
<path d="M13 29Q15 33 19 34" fill="none" stroke="#FAEDCD" strokeWidth={sw(3)}/>

    </svg>
  );
});

RiceIcon.displayName = 'RiceIcon';

export default RiceIcon;
