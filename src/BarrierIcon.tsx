import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const BarrierIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M13 39V26M35 39V26" fill="none" strokeWidth={sw(5)}/>
<rect x="6" y="13" width="35" height="16" rx="2" fill="#E9C46A"/>
<path d="M10 18L16 24M21 18L27 24M32 18L38 24" fill="none" stroke="#264653" strokeWidth={sw(5)}/>

    </svg>
  );
});

BarrierIcon.displayName = 'BarrierIcon';

export default BarrierIcon;
