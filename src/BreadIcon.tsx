import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const BreadIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<g transform="rotate(-43 24 24)">
<path d="M4 24Q4 14 24 14Q44 14 44 24Q44 34 24 34Q4 34 4 24Z" fill="#E9C46A"/>
<path d="M12 19Q16 21 17 25M21 17.5Q25 19 27 23M31 18Q35 20 36 23" fill="none" stroke="#8B5E3C" strokeWidth={sw(3)}/>
<path d="M13 28Q17 30 22 30" fill="none" stroke="#FAEDCD" strokeWidth={sw(2.6)}/>
</g>

    </svg>
  );
});

BreadIcon.displayName = 'BreadIcon';

export default BreadIcon;
