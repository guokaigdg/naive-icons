import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const GymIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<g transform="rotate(-32 24 24)">
<rect x="5" y="19" width="38" height="10" rx="4" fill="#264653"/>
<rect x="9" y="12" width="8" height="24" rx="4" fill="#E9C46A"/>
<rect x="31" y="12" width="8" height="24" rx="4" fill="#E9C46A"/>
<path d="M12 17V22M35 17V22" fill="none" stroke="#FAEDCD" strokeWidth={sw(3)}/>
</g>

    </svg>
  );
});

GymIcon.displayName = 'GymIcon';

export default GymIcon;
