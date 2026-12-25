import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ChickenIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M14 16Q6 7 17 10Q20 2 25 9Q35 4 33 16Z" fill="#E76F51" strokeWidth={sw(3)}/>
<path d="M28 28Q37 36 29 40Q22 42 21 32Z" fill="#E76F51" strokeWidth={sw(3)}/>
<path d="M31 20Q40 19 43 26L32 30Z" fill="#E9C46A" strokeWidth={sw(3)}/>
<path d="M6 35Q11 30 11 23C11 9 34 10 34 23Q34 36 17 38L19 34Q13 37 6 35Z" fill="#FFFFFF"/>
<circle cx="26" cy="22" r="2.5" fill="#2A2A2A" stroke="none"/>

    </svg>
  );
});

ChickenIcon.displayName = 'ChickenIcon';

export default ChickenIcon;
