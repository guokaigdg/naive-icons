import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const HatIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M12 30L15 14Q16 9 24 13Q31 8 33 14L36 30Z" fill="#E9C46A"/>
<path d="M14 25H34" fill="none" stroke="#264653" strokeWidth={sw(5)}/>
<ellipse cx="24" cy="32" rx="17" ry="5" fill="#E9C46A" strokeWidth={sw(2.5)}/>

    </svg>
  );
});

HatIcon.displayName = 'HatIcon';

export default HatIcon;
