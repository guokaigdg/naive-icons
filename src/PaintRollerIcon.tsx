import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const PaintRollerIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M36 14H41V23L22 27V34" fill="none" strokeWidth={sw(4)}/>
<rect x="7" y="10" width="27" height="11" rx="4" fill="#2A9D8F"/>
<rect x="17" y="30" width="10" height="12" rx="3" fill="#8B5E3C"/>
<path d="M13 15H21" fill="none" stroke="#FAEDCD" strokeWidth={sw(3)}/>

    </svg>
  );
});

PaintRollerIcon.displayName = 'PaintRollerIcon';

export default PaintRollerIcon;
