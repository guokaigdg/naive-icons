import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const CampfireIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M9 34L39 41M9 41L39 34" fill="none" stroke="#8B5E3C" strokeWidth={sw(5)}/>
<path d="M22 6Q34 12 31 19L37 16C43 30 32 33 25 32C12 29 6 28 12 18L17 22Q18 12 22 6Z" fill="#E76F51"/>
<path d="M24 21Q12 29 24 31Q31 30 24 21Z" fill="#E9C46A" stroke="none"/>

    </svg>
  );
});

CampfireIcon.displayName = 'CampfireIcon';

export default CampfireIcon;
