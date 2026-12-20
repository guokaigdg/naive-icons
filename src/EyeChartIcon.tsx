import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const EyeChartIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M14 5 V11 M34 5 V11" stroke={props.color ?? '#2A2A2A'} strokeWidth={sw(2.5)} fill="none"/>
<rect x="7" y="11" width="34" height="32" rx="3" fill="#FFFFFF"/>
<path d="M15 16 H27 V19.5 H19 V22 H25 V25 H19 V27.5 H27 V31 H15 Z" fill="#264653" stroke="none"/>
<path d="M31 17 H37 M31 21 H37 M31 25 H37" stroke="#264653" strokeWidth={sw(2)} fill="none"/>
<path d="M15 36 H33 M15 39.5 H27" stroke="#E76F51" strokeWidth={sw(2)} fill="none"/>

    </svg>
  );
});

EyeChartIcon.displayName = 'EyeChartIcon';

export default EyeChartIcon;
