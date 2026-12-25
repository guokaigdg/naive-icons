import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ArrowUpDownIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M24 7V41" fill="none" stroke="#264653" strokeWidth={sw(4)}/>
<path d="M16 15L24 7L32 15" fill="none" stroke="#2A9D8F" strokeWidth={sw(4)}/>
<path d="M16 33L24 41L32 33" fill="none" stroke="#E76F51" strokeWidth={sw(4)}/>

    </svg>
  );
});

ArrowUpDownIcon.displayName = 'ArrowUpDownIcon';

export default ArrowUpDownIcon;
