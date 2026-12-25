import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const CafeIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M34 10L42 40M7 41L13 8H35L29 41" fill="none" stroke="#8B5E3C" strokeWidth={sw(4)}/>
<path d="M13 8H35L30 36H8Z" fill="#264653"/>
<path d="M15 19H26Q28 30 20 30Q13 30 15 19Z" fill="#FAEDCD" stroke="none"/>
<path d="M25 20Q33 22 25 26" fill="none" stroke="#FAEDCD" strokeWidth={sw(2.5)}/>
<path d="M21 16L22 13" fill="none" stroke="#E9C46A" strokeWidth={sw(2.6)}/>

    </svg>
  );
});

CafeIcon.displayName = 'CafeIcon';

export default CafeIcon;
