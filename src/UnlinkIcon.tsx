import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const UnlinkIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<g transform="rotate(-36 24 24)">
<path d="M17 16H12C1 16 1 32 12 32H17M31 16H36C47 16 47 32 36 32H31" fill="none" stroke="#264653" strokeWidth={sw(5)}/>
<path d="M20 7L24 16M24 32L28 41" fill="none" stroke="#E76F51" strokeWidth={sw(4)}/>
</g>

    </svg>
  );
});

UnlinkIcon.displayName = 'UnlinkIcon';

export default UnlinkIcon;
