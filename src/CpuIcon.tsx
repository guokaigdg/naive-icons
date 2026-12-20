import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const CpuIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="12" y="12" width="24" height="24" rx="4" fill="#2A9D8F"/>
<rect x="18" y="18" width="12" height="12" rx="2" fill="#E9C46A" stroke="none"/>
<path d="M12 17 L7 17 M12 24 L7 24 M12 31 L7 31" stroke={props.color ?? '#2A2A2A'} strokeWidth={sw(3)} fill="none"/>
<path d="M36 17 L41 17 M36 24 L41 24 M36 31 L41 31" stroke={props.color ?? '#2A2A2A'} strokeWidth={sw(3)} fill="none"/>
<path d="M17 12 L17 7 M24 12 L24 7 M31 12 L31 7" stroke={props.color ?? '#2A2A2A'} strokeWidth={sw(3)} fill="none"/>
<path d="M17 36 L17 41 M24 36 L24 41 M31 36 L31 41" stroke={props.color ?? '#2A2A2A'} strokeWidth={sw(3)} fill="none"/>

    </svg>
  );
});

CpuIcon.displayName = 'CpuIcon';

export default CpuIcon;
