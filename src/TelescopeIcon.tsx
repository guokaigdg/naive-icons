import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const TelescopeIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M23 18L12 40M23 18L34 40" fill="none" strokeWidth={sw(4)}/>
<path d="M11 17L34 9L39 22L15 27Z" fill="#E9C46A"/>
<path d="M34 8L40 23M7 24L9 29" fill="none" stroke="#264653" strokeWidth={sw(6)}/>

    </svg>
  );
});

TelescopeIcon.displayName = 'TelescopeIcon';

export default TelescopeIcon;
