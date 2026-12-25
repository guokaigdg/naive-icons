import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const PawPrintIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M11 34C11 28 18 27 21 22Q25 17 31 24C35 30 40 34 37 39Q35 43 29 40Q24 37 17 39Q11 40 11 34Z" fill="#F4A6A4"/>
<ellipse cx="10" cy="21" rx="3.7" ry="5.3" fill="#F4A6A4" strokeWidth={sw(3)} transform="rotate(-18 10 21)"/>
<ellipse cx="20" cy="12" rx="4" ry="5.5" fill="#F4A6A4" strokeWidth={sw(3)}/>
<ellipse cx="31" cy="14" rx="4" ry="5.5" fill="#F4A6A4" strokeWidth={sw(3)} transform="rotate(13 31 14)"/>
<ellipse cx="39" cy="24" rx="3.5" ry="5" fill="#F4A6A4" strokeWidth={sw(3)} transform="rotate(20 39 24)"/>

    </svg>
  );
});

PawPrintIcon.displayName = 'PawPrintIcon';

export default PawPrintIcon;
