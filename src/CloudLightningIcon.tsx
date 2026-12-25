import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const CloudLightningIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M14 29C3 29 3 15 13 15C15 4 31 3 34 15C44 14 46 29 35 29Z" fill="#FAEDCD"/>
<path d="M23 21H33L27 29H34L18 42L21 33H14Z" fill="#E9C46A" strokeWidth={sw(3)}/>
<path d="M19 14Q20 11 24 11" fill="none" stroke="#FFFFFF" strokeWidth={sw(3)}/>

    </svg>
  );
});

CloudLightningIcon.displayName = 'CloudLightningIcon';

export default CloudLightningIcon;
