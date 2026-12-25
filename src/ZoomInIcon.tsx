import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ZoomInIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M30 30L41 41" fill="none" stroke="#264653" strokeWidth={sw(6)}/>
<circle cx="20" cy="20" r="14" fill="#FAEDCD"/>
<path d="M14 20H26M20 14V26" fill="none" stroke="#2A9D8F" strokeWidth={sw(4)}/>

    </svg>
  );
});

ZoomInIcon.displayName = 'ZoomInIcon';

export default ZoomInIcon;
