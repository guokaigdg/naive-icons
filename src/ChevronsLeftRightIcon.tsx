import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ChevronsLeftRightIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M18 13L7 24L18 35" fill="none" stroke="#E76F51" strokeWidth={sw(5)}/>
<path d="M30 13L41 24L30 35" fill="none" stroke="#2A9D8F" strokeWidth={sw(5)}/>

    </svg>
  );
});

ChevronsLeftRightIcon.displayName = 'ChevronsLeftRightIcon';

export default ChevronsLeftRightIcon;
