import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SkateboardIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<g transform="rotate(-14 24 24)">
<rect x="7" y="19" width="34" height="11" rx="5.5" fill="#264653"/>
<path d="M12 24 H36" stroke="#8B5E3C" strokeWidth={sw(2.4)} fill="none"/>
<circle cx="13" cy="22" r="1" fill="#FAEDCD" stroke="none"/>
<circle cx="24" cy="21.5" r="1" fill="#FAEDCD" stroke="none"/>
<circle cx="35" cy="22" r="1" fill="#FAEDCD" stroke="none"/>
<path d="M13 30 V33 M35 30 V33" stroke={props.color ?? '#2A2A2A'} strokeWidth={sw(3)} fill="none"/>
<circle cx="13" cy="35" r="3.6" fill="#E9C46A"/>
<circle cx="35" cy="35" r="3.6" fill="#E9C46A"/>
</g>

    </svg>
  );
});

SkateboardIcon.displayName = 'SkateboardIcon';

export default SkateboardIcon;
