import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const MaximizeIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M6 16 L6 6 L16 6" fill="none" stroke={props.color ?? '#2A2A2A'} strokeWidth={sw(4.5)}/>
<path d="M32 6 L42 6 L42 16" fill="none" stroke={props.color ?? '#2A2A2A'} strokeWidth={sw(4.5)}/>
<path d="M42 32 L42 42 L32 42" fill="none" stroke={props.color ?? '#2A2A2A'} strokeWidth={sw(4.5)}/>
<path d="M16 42 L6 42 L6 32" fill="none" stroke={props.color ?? '#2A2A2A'} strokeWidth={sw(4.5)}/>
<circle cx="24" cy="24" r="3" fill="#E76F51"/>

    </svg>
  );
});

MaximizeIcon.displayName = 'MaximizeIcon';

export default MaximizeIcon;
