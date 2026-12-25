import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const HelicopterIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M10 9H32M21 10V18M13 33V39M26 33V39M10 39H30" fill="none" strokeWidth={sw(4)}/>
<path d="M6 25C8 13 26 13 30 20L40 17V24L31 26Q27 37 12 33Q5 32 6 25Z" fill="#2A9D8F"/>
<path d="M9 25Q11 18 19 18V26H9Z" fill="#FAEDCD" stroke="none"/>
<path d="M39 13L41 26" fill="none" stroke="#E76F51" strokeWidth={sw(4)}/>

    </svg>
  );
});

HelicopterIcon.displayName = 'HelicopterIcon';

export default HelicopterIcon;
