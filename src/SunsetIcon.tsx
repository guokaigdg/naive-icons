import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SunsetIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M10 28A14 14 0 0 1 38 28Z" fill="#E76F51"/>
<path d="M6 28H42" fill="none" strokeWidth={sw(4)}/>
<path d="M24 6V9M7 12L10 15M38 15L41 12" fill="none" stroke="#E9C46A" strokeWidth={sw(3)}/>
<path d="M13 35H35M19 41H29" fill="none" stroke="#2A9D8F" strokeWidth={sw(3.5)}/>

    </svg>
  );
});

SunsetIcon.displayName = 'SunsetIcon';

export default SunsetIcon;
