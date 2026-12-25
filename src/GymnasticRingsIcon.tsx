import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const GymnasticRingsIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M8 7H40M13 7V21M35 7V21" fill="none" stroke="#264653" strokeWidth={sw(3.5)}/>
<circle cx="13.5" cy="30" r="7.7" fill="none" stroke="#8B5E3C" strokeWidth={sw(4.5)}/>
<circle cx="34.5" cy="30" r="7.7" fill="none" stroke="#8B5E3C" strokeWidth={sw(4.5)}/>
<path d="M13 18V22M35 18V22" fill="none" stroke="#E9C46A" strokeWidth={sw(4)}/>

    </svg>
  );
});

GymnasticRingsIcon.displayName = 'GymnasticRingsIcon';

export default GymnasticRingsIcon;
