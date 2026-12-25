import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const MarketIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M10 15V32M38 15V32" fill="none" stroke="#8B5E3C" strokeWidth={sw(3.5)}/>
<path d="M6 17L12 8H36L42 17Q36 22 30 17Q24 23 18 17Q12 22 6 17Z" fill="#E9C46A"/>
<circle cx="17" cy="26" r="5" fill="#588157" stroke="none"/>
<circle cx="28" cy="26" r="6" fill="#E76F51" stroke="none"/>
<path d="M7 30H41L37 40H11Z" fill="#8B5E3C"/>
<path d="M16 35H31" fill="none" stroke="#FAEDCD" strokeWidth={sw(2.5)}/>

    </svg>
  );
});

MarketIcon.displayName = 'MarketIcon';

export default MarketIcon;
