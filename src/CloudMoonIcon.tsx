import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const CloudMoonIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M35 7Q18 6 22 24L38 29L42 19Q30 26 35 7Z" fill="#E9C46A"/>
<path d="M12 38C4 38 4 28 10 27C11 14 28 14 29 27C42 30 35 38 30 38Z" fill="#FAEDCD"/>

    </svg>
  );
});

CloudMoonIcon.displayName = 'CloudMoonIcon';

export default CloudMoonIcon;
