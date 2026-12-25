import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const StopSignIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M24 30V41" fill="none" strokeWidth={sw(5)}/>
<path d="M17 42H31" fill="none" strokeWidth={sw(3)}/>
<path d="M17 6H31L40 15V27L31 36H17L8 27V15Z" fill="#E76F51"/>
<rect x="17" y="14" width="14" height="14" rx="2.5" fill="#FFFFFF" stroke="none"/>

    </svg>
  );
});

StopSignIcon.displayName = 'StopSignIcon';

export default StopSignIcon;
