import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const MilkIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M11 36V22Q11 16 18 13V9H30V13Q37 16 37 22V36Q37 41 32 41H16Q11 41 11 36Z" fill="#2A9D8F"/>
<rect x="15" y="6" width="18" height="6" rx="2" fill="#FFFFFF"/>
<path d="M13 23Q20 19 26 23Q31 26 35 23V35Q35 39 30 39H17Q13 39 13 35Z" fill="#FFFFFF" stroke="none"/>
<path d="M17 18L20 16" fill="none" stroke="#FAEDCD" strokeWidth={sw(3)}/>

    </svg>
  );
});

MilkIcon.displayName = 'MilkIcon';

export default MilkIcon;
