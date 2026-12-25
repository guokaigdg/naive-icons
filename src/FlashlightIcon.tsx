import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const FlashlightIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<g transform="translate(-1 2)">
<g transform="rotate(37 24 24)">
<path d="M11 8H37L34 17L29 23V41H19V23L14 17Z" fill="#264653"/>
<path d="M15 10H33L31 15H17Z" fill="#E9C46A" stroke="none"/>
<circle cx="24" cy="30" r="3" fill="#E76F51" stroke="none"/>
</g>
</g>

    </svg>
  );
});

FlashlightIcon.displayName = 'FlashlightIcon';

export default FlashlightIcon;
