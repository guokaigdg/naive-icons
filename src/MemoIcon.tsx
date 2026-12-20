import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const MemoIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M10 11 H38 V37 H10 Z" fill="#E9C46A"/>
<circle cx="24" cy="9" r="3.4" fill="#E76F51"/>
<path d="M16 19 H32 M16 25 H32 M16 31 H26" stroke="#264653" strokeWidth={sw(2.4)} fill="none"/>

    </svg>
  );
});

MemoIcon.displayName = 'MemoIcon';

export default MemoIcon;
