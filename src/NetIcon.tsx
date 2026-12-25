import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const NetIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<g transform="translate(0 1)">
<path d="M7 13V40M41 13V40" fill="none" strokeWidth={sw(5)}/>
<rect x="7" y="16" width="34" height="18" rx="2" fill="#2A9D8F"/>
<path d="M15 17V32M24 17V32M33 17V32M9 25H39" fill="none" stroke="#FAEDCD" strokeWidth={sw(2.5)}/>
<circle cx="30" cy="10" r="6" fill="#E9C46A"/>
</g>

    </svg>
  );
});

NetIcon.displayName = 'NetIcon';

export default NetIcon;
