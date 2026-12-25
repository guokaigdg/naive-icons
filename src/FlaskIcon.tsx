import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const FlaskIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M18 9H30V19L41 36Q43 40 37 41H11Q5 40 7 36L18 19Z" fill="#2A9D8F"/>
<path d="M20 11H28V20L32 26Q22 23 15 28L20 19Z" fill="#FAEDCD" stroke="none"/>
<path d="M15 8H33" fill="none" strokeWidth={sw(4)}/>
<path d="M14 35H20M16 30H20" fill="none" stroke="#FFFFFF" strokeWidth={sw(2.6)}/>

    </svg>
  );
});

FlaskIcon.displayName = 'FlaskIcon';

export default FlaskIcon;
