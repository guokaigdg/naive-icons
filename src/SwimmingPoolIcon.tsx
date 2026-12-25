import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SwimmingPoolIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M6 21H42" fill="none" stroke="#264653" strokeWidth={sw(4)}/>
<path d="M6 28Q10 24 15 28Q20 32 25 28Q30 24 35 28L42 26V39H6Z" fill="#2A9D8F"/>
<path d="M12 26V13Q12 6 19 8M26 26V13Q26 6 33 8M12 14H26" fill="none" strokeWidth={sw(3.5)}/>
<path d="M12 34Q16 31 20 34T28 34T36 34" fill="none" stroke="#FAEDCD" strokeWidth={sw(2.5)}/>

    </svg>
  );
});

SwimmingPoolIcon.displayName = 'SwimmingPoolIcon';

export default SwimmingPoolIcon;
