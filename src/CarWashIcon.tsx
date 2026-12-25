import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const CarWashIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M11 11V15M19 7V13M29 7V13M37 11V15" fill="none" stroke="#2A9D8F" strokeWidth={sw(4)}/>
<path d="M10 29L15 20H33L38 29Z" fill="#FAEDCD"/>
<rect x="7" y="28" width="34" height="11" rx="4" fill="#E9C46A"/>
<circle cx="13" cy="33" r="3" fill="#2A2A2A" stroke="none"/>
<circle cx="35" cy="33" r="3" fill="#2A2A2A" stroke="none"/>
<path d="M12 39V41M36 39V41" fill="none" strokeWidth={sw(4)}/>

    </svg>
  );
});

CarWashIcon.displayName = 'CarWashIcon';

export default CarWashIcon;
