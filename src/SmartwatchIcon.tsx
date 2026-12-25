import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SmartwatchIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M16 14V8Q16 5 20 5H28Q32 5 32 8V40Q32 43 28 43H20Q16 43 16 40Z" fill="#264653"/>
<rect x="10" y="12" width="28" height="24" rx="7" fill="#2A9D8F"/>
<path d="M15 25H20L23 19L27 29L30 24H33" fill="none" stroke="#FAEDCD" strokeWidth={sw(3)}/>
<path d="M40 20V25" fill="none" strokeWidth={sw(4)}/>

    </svg>
  );
});

SmartwatchIcon.displayName = 'SmartwatchIcon';

export default SmartwatchIcon;
