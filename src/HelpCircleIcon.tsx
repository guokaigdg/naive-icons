import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const HelpCircleIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<circle cx="24" cy="24" r="18.5" fill="#FAEDCD"/>
<path d="M16 18C17 10 33 10 32 19Q31 23 26 24Q23 25 23 28" fill="none" stroke="#264653" strokeWidth={sw(4.5)}/>
<circle cx="23" cy="35" r="3.2" fill="#E76F51" stroke="none"/>

    </svg>
  );
});

HelpCircleIcon.displayName = 'HelpCircleIcon';

export default HelpCircleIcon;
