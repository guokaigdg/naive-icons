import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const BroccoliIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M18 41L19 30L10 24L16 18L24 25L31 18L38 24L29 30L30 41Z" fill="#2A9D8F"/>
<path d="M13 26C4 26 3 13 13 13Q14 7 21 8C26 4 33 7 34 13C44 14 44 26 35 26Q31 26 29 22Q24 27 19 22Q17 26 13 26Z" fill="#588157"/>
<path d="M13 18Q16 17 17 15M22 32V36" fill="none" stroke="#FAEDCD" strokeWidth={sw(3)}/>

    </svg>
  );
});

BroccoliIcon.displayName = 'BroccoliIcon';

export default BroccoliIcon;
