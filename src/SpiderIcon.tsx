import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SpiderIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M19 19L12 13L6 16M29 19L36 13L42 16M17 22L10 20L6 26M31 22L38 20L42 26M17 27L9 29L7 35M31 27L39 29L41 35M21 29L15 36V40M27 29L33 36V40" fill="none" strokeWidth={sw(3)}/>
<circle cx="24" cy="25" r="10" fill="#264653"/>
<circle cx="20" cy="22" r="2" fill="#FAEDCD" stroke="none"/>
<circle cx="28" cy="22" r="2" fill="#FAEDCD" stroke="none"/>

    </svg>
  );
});

SpiderIcon.displayName = 'SpiderIcon';

export default SpiderIcon;
