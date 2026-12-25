import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const PowerPlantIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M7 39V26L21 20V39Z" fill="#E9C46A"/>
<path d="M19 14H37Q34 25 42 40H14Q22 27 19 14Z" fill="#264653"/>
<path d="M28 18L22 29H27L25 36L35 25H30L32 18Z" fill="#E9C46A" stroke="none"/>
<path d="M23 9Q24 5 29 7T38 6" fill="none" stroke="#2A9D8F" strokeWidth={sw(3)}/>

    </svg>
  );
});

PowerPlantIcon.displayName = 'PowerPlantIcon';

export default PowerPlantIcon;
