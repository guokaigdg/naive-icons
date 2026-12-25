import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ShovelIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<g transform="rotate(39 24 24)">
<path d="M24 13V31" fill="none" stroke="#8B5E3C" strokeWidth={sw(6)}/>
<path d="M16 6H32Q32 16 24 16Q16 16 16 6Z" fill="#E76F51"/>
<path d="M20 9H28Q28 13 24 13Q20 13 20 8Z" fill="#FAEDCD" stroke="none"/>
<path d="M13 26H35Q36 39 24 44Q12 39 13 26Z" fill="#2A9D8F"/>
<path d="M24 28V36" fill="none" stroke="#FAEDCD" strokeWidth={sw(3)}/>
</g>

    </svg>
  );
});

ShovelIcon.displayName = 'ShovelIcon';

export default ShovelIcon;
