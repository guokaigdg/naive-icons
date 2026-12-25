import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ConfusedIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<circle cx="24" cy="24" r="18" fill="#E9C46A"/>
<path d="M12 19L19 15M28 16L34 17M17 32L23 29L30 31" fill="none" strokeWidth={sw(3)}/>
<circle cx="18" cy="21" r="2" fill="#2A2A2A" stroke="none"/>
<circle cx="31" cy="21" r="2" fill="#2A2A2A" stroke="none"/>

    </svg>
  );
});

ConfusedIcon.displayName = 'ConfusedIcon';

export default ConfusedIcon;
