import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const FishingIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M8 40Q8 8 34 7V19" fill="none" strokeWidth={sw(3)}/>
<path d="M8 40L10 29" fill="none" stroke="#8B5E3C" strokeWidth={sw(5)}/>
<circle cx="15" cy="30" r="4" fill="#E9C46A"/>
<path d="M34 18Q22 21 27 32L21 39L34 42L33 35Q47 27 34 18Z" fill="#2A9D8F"/>
<circle cx="34" cy="24" r="1.9" fill="#2A2A2A" stroke="none"/>
<path d="M29 29L35 31" fill="none" stroke="#FAEDCD" strokeWidth={sw(2.6)}/>

    </svg>
  );
});

FishingIcon.displayName = 'FishingIcon';

export default FishingIcon;
