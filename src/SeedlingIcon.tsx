import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SeedlingIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M12 37Q16 29 24 35Q32 29 36 37Q25 47 12 37Z" fill="#8B5E3C"/>
<path d="M24 35V20" fill="none" strokeWidth={sw(3)}/>
<path d="M24 26Q9 27 7 14Q21 12 24 26Z" fill="#588157"/>
<path d="M24 20Q23 6 40 6Q40 20 24 20Z" fill="#588157"/>

    </svg>
  );
});

SeedlingIcon.displayName = 'SeedlingIcon';

export default SeedlingIcon;
