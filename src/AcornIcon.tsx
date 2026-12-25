import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const AcornIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<g transform="rotate(26 24 24)">
<path d="M11 20C11 29 13 35 20 38Q23 39 24 42Q25 39 29 38C35 35 37 28 37 20Z" fill="#E9C46A"/>
<path d="M9 21C7 15 15 10 24 10C34 10 40 15 39 21C38 25 30 21 24 21Q18 21 13 23Q10 24 9 21Z" fill="#8B5E3C"/>
<path d="M24 10Q24 6 28 5" fill="none" strokeWidth={sw(3.5)}/>
<path d="M17 27Q17 31 20 33" fill="none" stroke="#FAEDCD" strokeWidth={sw(3.2)}/>
</g>

    </svg>
  );
});

AcornIcon.displayName = 'AcornIcon';

export default AcornIcon;
