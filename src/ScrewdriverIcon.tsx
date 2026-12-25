import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ScrewdriverIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<g transform="rotate(42 24 24)">
<path d="M24 9V25" fill="none" strokeWidth={sw(5)}/>
<path d="M19 11L21 5H27L29 11L24 16Z" fill="#264653"/>
<rect x="16" y="22" width="16" height="20" rx="6" fill="#E9C46A"/>
<path d="M24 28V36" fill="none" stroke="#8B5E3C" strokeWidth={sw(3)}/>
</g>

    </svg>
  );
});

ScrewdriverIcon.displayName = 'ScrewdriverIcon';

export default ScrewdriverIcon;
