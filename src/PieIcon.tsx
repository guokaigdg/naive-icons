import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const PieIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<ellipse cx="24" cy="29" rx="16" ry="8" fill="#8B5E3C"/>
<ellipse cx="24" cy="22" rx="16" ry="9" fill="#E9C46A"/>
<path d="M13 20L19 17L25 22L30 18L34 23" fill="none" stroke="#8B5E3C" strokeWidth={sw(3)}/>

    </svg>
  );
});

PieIcon.displayName = 'PieIcon';

export default PieIcon;
