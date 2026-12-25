import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const GoatIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M19 17Q18 8 9 5Q10 14 16 17ZM29 17Q30 8 39 5Q38 14 32 17Z" fill="#8B5E3C"/>
<path d="M18 28Q18 39 24 43Q30 38 30 28Z" fill="#2A2A2A" stroke="none"/>
<path d="M13 24Q10 28 5 26Q5 16 15 16Q24 10 33 16Q43 16 43 26Q38 28 35 24Q33 35 24 36Q15 35 13 24Z" fill="#FAEDCD"/>
<circle cx="18.5" cy="21.5" r="2" fill="#2A2A2A" stroke="none"/>
<circle cx="29.5" cy="21.5" r="2" fill="#2A2A2A" stroke="none"/>
<path d="M20 27Q24 25 28 27Q24 34 20 27Z" fill="#264653" stroke="none"/>
<path d="M9.5 22.5L11 21M38.5 22.5L37 21" fill="none" stroke="#8B5E3C" strokeWidth={sw(2.3)}/>

    </svg>
  );
});

GoatIcon.displayName = 'GoatIcon';

export default GoatIcon;
