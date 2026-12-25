import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const MarkerIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<g transform="rotate(28 24 24)">
<path d="M16 16L20 10H28L32 16V41H16Z" fill="#264653"/>
<rect x="14" y="12" width="19" height="13" rx="3" fill="#E9C46A"/>
<path d="M20 11L24 5L28 11Z" fill="#E76F51" stroke="none"/>
<path d="M22 29V36" fill="none" stroke="#FAEDCD" strokeWidth={sw(3)}/>
</g>

    </svg>
  );
});

MarkerIcon.displayName = 'MarkerIcon';

export default MarkerIcon;
