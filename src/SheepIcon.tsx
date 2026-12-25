import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SheepIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M15 10Q19 4 24 8Q31 4 34 11Q42 10 41 19Q45 24 40 29Q41 36 33 36Q30 44 24 40Q17 44 14 36Q6 36 8 28Q3 23 7 18Q5 11 15 10Z" fill="#FFFFFF"/>
<path d="M15 19Q20 14 24 17Q29 14 33 19Q38 18 38 24L32 25Q32 35 24 35Q16 35 16 25L10 24Q10 18 15 19Z" fill="#264653" stroke="none"/>
<circle cx="20" cy="23" r="2" fill="#FFFFFF" stroke="none"/>
<circle cx="28" cy="23" r="2" fill="#FFFFFF" stroke="none"/>
<ellipse cx="24" cy="30" rx="3.5" ry="2.5" fill="#F4A6A4" stroke="none"/>

    </svg>
  );
});

SheepIcon.displayName = 'SheepIcon';

export default SheepIcon;
