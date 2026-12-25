import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const BicycleIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<circle cx="13" cy="31" r="8" fill="none" strokeWidth={sw(3)}/>
<circle cx="35" cy="31" r="8" fill="none" strokeWidth={sw(3)}/>
<path d="M13 31L19 19H30L24 31H13M24 31L17 14" fill="none" stroke="#2A9D8F" strokeWidth={sw(3.5)}/>
<path d="M35 31L28 10H35M12 14H21" fill="none" strokeWidth={sw(3.3)}/>
<circle cx="24" cy="31" r="3" fill="#E76F51" stroke="none"/>

    </svg>
  );
});

BicycleIcon.displayName = 'BicycleIcon';

export default BicycleIcon;
