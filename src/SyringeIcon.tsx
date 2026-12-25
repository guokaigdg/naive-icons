import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SyringeIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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
<path d="M24 6V15M18 6H30M24 33V44" fill="none" strokeWidth={sw(3)}/>
<rect x="17" y="13" width="14" height="21" rx="3" fill="#FAEDCD" strokeWidth={sw(3)}/>
<path d="M19 23H29V31Q29 32 27 32H21Q19 32 19 31Z" fill="#2A9D8F" stroke="none"/>
<path d="M13 13H35M18 19H22M18 25H22" fill="none" strokeWidth={sw(3.2)}/>
</g>

    </svg>
  );
});

SyringeIcon.displayName = 'SyringeIcon';

export default SyringeIcon;
