import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SnowboardIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<g transform="rotate(-28 24 24)">
<path d="M12 13Q24 16 36 13C45 10 45 38 36 35Q24 32 12 35C3 38 3 10 12 13Z" fill="#E9C46A"/>
<rect x="10" y="17" width="9" height="14" rx="4" fill="#264653" strokeWidth={sw(3)} transform="rotate(-15 14 24)"/>
<rect x="29" y="17" width="9" height="14" rx="4" fill="#264653" strokeWidth={sw(3)} transform="rotate(15 34 24)"/>
<path d="M12 24H17M31 24H36" fill="none" stroke="#FAEDCD" strokeWidth={sw(2.5)}/>
</g>

    </svg>
  );
});

SnowboardIcon.displayName = 'SnowboardIcon';

export default SnowboardIcon;
