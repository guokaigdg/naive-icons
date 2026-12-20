import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ShuffleIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M6 13 C 16 13 20 33 30 33 L38 33" stroke="#2A9D8F" strokeWidth={sw(4)} fill="none"/>
<path d="M42 33 L34 29 L34 37 Z" fill="#2A9D8F" stroke="none"/>
<path d="M6 33 C 16 33 20 13 30 13 L38 13" stroke="#E76F51" strokeWidth={sw(4)} fill="none"/>
<path d="M42 13 L34 9 L34 17 Z" fill="#E76F51" stroke="none"/>

    </svg>
  );
});

ShuffleIcon.displayName = 'ShuffleIcon';

export default ShuffleIcon;
