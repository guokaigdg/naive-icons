import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const FriedEggIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M32 16L41 7" fill="none" stroke="#8B5E3C" strokeWidth={sw(6)}/>
<circle cx="20" cy="27" r="15" fill="#264653"/>
<path d="M10 29Q7 23 14 22Q17 14 23 17Q31 16 31 24Q35 30 27 33Q24 40 17 36Q10 37 10 29Z" fill="#FFFFFF" stroke="none"/>
<circle cx="21" cy="26" r="6" fill="#E9C46A" stroke="none"/>

    </svg>
  );
});

FriedEggIcon.displayName = 'FriedEggIcon';

export default FriedEggIcon;
