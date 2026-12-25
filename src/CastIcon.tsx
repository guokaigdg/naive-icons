import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const CastIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M8 19V10H41V36H30" fill="none" stroke="#264653" strokeWidth={sw(4)}/>
<path d="M9 23Q23 23 24 38M9 31Q16 31 16 38" fill="none" stroke="#2A9D8F" strokeWidth={sw(4)}/>
<circle cx="8" cy="38" r="3" fill="#E76F51" stroke="none"/>

    </svg>
  );
});

CastIcon.displayName = 'CastIcon';

export default CastIcon;
