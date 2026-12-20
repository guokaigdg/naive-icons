import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const EarIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M13.5 21a12.25 12.25 0 1 1 22.75 6.3a17.5 17.5 0 0 1-3.5 3.5a14 14 0 0 0-3.5 5.25a7.875 7.875 0 0 1-11.9 2.45" strokeWidth={sw(3.4)}/>
<path d="M20.5 21a5.25 5.25 0 1 1 8.75 3.85" stroke="#F4A6A4" strokeWidth={sw(3.4)}/>

    </svg>
  );
});

EarIcon.displayName = 'EarIcon';

export default EarIcon;
