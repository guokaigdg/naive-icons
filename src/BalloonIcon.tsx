import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const BalloonIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<circle cx="24" cy="21" r="15" fill="#E76F51"/>
<path d="M24 36Q30 39 22 43" fill="none" strokeWidth={sw(3)}/>
<path d="M15 20Q15 14 20 12" fill="none" stroke="#FAEDCD" strokeWidth={sw(4)}/>

    </svg>
  );
});

BalloonIcon.displayName = 'BalloonIcon';

export default BalloonIcon;
