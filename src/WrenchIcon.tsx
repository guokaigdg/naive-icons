import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const WrenchIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<circle cx="14" cy="34" r="7" fill="#2A9D8F"/>
<circle cx="14" cy="34" r="2.8" fill="#FAEDCD" stroke="none"/>
<path d="M18.5 30.5l11-11" stroke="#2A9D8F" strokeWidth={sw(7)}/>
<path d="M41 14A8 8 0 1 1 33 6" stroke="#2A9D8F" strokeWidth={sw(5.6)}/>

    </svg>
  );
});

WrenchIcon.displayName = 'WrenchIcon';

export default WrenchIcon;
