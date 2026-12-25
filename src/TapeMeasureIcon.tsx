import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const TapeMeasureIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M6 18V30C6 37 18 38 27 36H42V25H30V18Z" fill="#2A9D8F"/>
<ellipse cx="18" cy="18" rx="12" ry="8" fill="#E9C46A"/>
<ellipse cx="18" cy="18" rx="5" ry="3" fill="#2A2A2A" stroke="none"/>
<path d="M13 28V31M20 29V32M27 28V31M34 27V30" fill="none" stroke="#FAEDCD" strokeWidth={sw(2.5)}/>

    </svg>
  );
});

TapeMeasureIcon.displayName = 'TapeMeasureIcon';

export default TapeMeasureIcon;
