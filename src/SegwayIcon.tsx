import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SegwayIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<circle cx="31" cy="32" r="8" fill="#264653"/>
<path d="M15 9L28 30L18 33" fill="none" stroke="#2A9D8F" strokeWidth={sw(4)}/>
<path d="M10 11L21 6" fill="none" strokeWidth={sw(4)}/>
<path d="M14 31L28 27L33 32L18 37Z" fill="#264653"/>
<circle cx="16" cy="34" r="8" fill="#E9C46A"/>
<circle cx="16" cy="34" r="3" fill="#264653" stroke="none"/>

    </svg>
  );
});

SegwayIcon.displayName = 'SegwayIcon';

export default SegwayIcon;
