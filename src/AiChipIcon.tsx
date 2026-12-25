import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const AiChipIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M6 19H42M6 29H42M19 6V42M29 6V42" fill="none" strokeWidth={sw(4)}/>
<rect x="10" y="10" width="28" height="28" rx="5" fill="#264653"/>
<path d="M24 13Q25 22 35 24Q25 26 24 35Q22 26 13 24Q22 22 24 13Z" fill="#E9C46A" stroke="none"/>

    </svg>
  );
});

AiChipIcon.displayName = 'AiChipIcon';

export default AiChipIcon;
