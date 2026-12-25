import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const GuitarIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<g transform="rotate(21 24 24)">
<path d="M20 6Q24 4 28 6L27 13H21Z" fill="#8B5E3C"/>
<path d="M24 17C14 17 17 23 16 26C15 29 10 29 11 35C12 45 36 45 37 35C38 29 33 29 32 26C31 23 34 17 24 17Z" fill="#E76F51"/>
<path d="M24 12V24" fill="none" strokeWidth={sw(4)}/>
<circle cx="24" cy="28" r="4.5" fill="#FAEDCD" strokeWidth={sw(3)}/>
<path d="M20 36H28" fill="none" strokeWidth={sw(3)}/>
</g>

    </svg>
  );
});

GuitarIcon.displayName = 'GuitarIcon';

export default GuitarIcon;
