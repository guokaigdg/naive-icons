import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const MoveIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M24 6V42M6 24H42" fill="none" stroke="#264653" strokeWidth={sw(4)}/>
<path d="M17 13L24 6L31 13M17 35L24 42L31 35" fill="none" stroke="#2A9D8F" strokeWidth={sw(4)}/>
<path d="M13 17L6 24L13 31M35 17L42 24L35 31" fill="none" stroke="#E76F51" strokeWidth={sw(4)}/>

    </svg>
  );
});

MoveIcon.displayName = 'MoveIcon';

export default MoveIcon;
