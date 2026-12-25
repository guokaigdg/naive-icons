import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const HearingAidIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M6 20C4 3 33 1 31 19Q31 25 24 32Q21 42 14 41Q7 40 8 30Z" fill="#FAEDCD"/>
<path d="M13 18C14 11 26 11 26 19Q26 25 20 25" fill="none" stroke="#8B5E3C" strokeWidth={sw(2.6)}/>
<path d="M10 30Q9 23 15 21Q23 20 23 27Q23 33 17 33Q12 37 10 30Z" fill="#2A9D8F"/>
<circle cx="16.5" cy="27.5" r="2.5" fill="#FAEDCD" stroke="none"/>
<path d="M36 14Q39.5 19 36 24M40 8Q46 18 40 30" fill="none" stroke="#264653" strokeWidth={sw(3)}/>

    </svg>
  );
});

HearingAidIcon.displayName = 'HearingAidIcon';

export default HearingAidIcon;
