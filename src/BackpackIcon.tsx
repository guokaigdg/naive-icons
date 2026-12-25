import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const BackpackIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M17 13Q24 1 31 13" fill="none" strokeWidth={sw(4)}/>
<path d="M8 37V23C8 5 40 5 40 23V37Q40 41 35 41H13Q8 41 8 37Z" fill="#E76F51"/>
<rect x="13" y="26" width="22" height="12" rx="4" fill="#E9C46A"/>
<path d="M16 20H30M28 27V31" fill="none" strokeWidth={sw(3)}/>

    </svg>
  );
});

BackpackIcon.displayName = 'BackpackIcon';

export default BackpackIcon;
