import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ArrowRightCircleIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<circle cx="24" cy="24" r="17" fill="none" stroke={props.color ?? '#2A2A2A'} strokeWidth={sw(3.5)}/>
<path d="M14 24 L27 24" stroke={props.color ?? '#2A2A2A'} strokeWidth={sw(3.5)} fill="none"/>
<path d="M36 24 L27 30.5 L27 17.5 Z" fill="#E76F51" stroke="none"/>

    </svg>
  );
});

ArrowRightCircleIcon.displayName = 'ArrowRightCircleIcon';

export default ArrowRightCircleIcon;
