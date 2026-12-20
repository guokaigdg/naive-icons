import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const BoldIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M19 13 L25.5 13 C 29.5 14 29.5 21 25.5 22 L19 22 Z" fill="#E76F51" stroke="none"/><path d="M16 10 L16 38" stroke={props.color ?? '#2A2A2A'} strokeWidth={sw(4.5)} fill="none"/><path d="M16 10 L26 10 C 32 10 32 24 26 24 L16 24" stroke={props.color ?? '#2A2A2A'} strokeWidth={sw(4)} fill="none"/><path d="M16 24 L28 24 C 34 24 34 38 28 38 L16 38" stroke={props.color ?? '#2A2A2A'} strokeWidth={sw(4)} fill="none"/>

    </svg>
  );
});

BoldIcon.displayName = 'BoldIcon';

export default BoldIcon;
