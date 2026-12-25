import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ScoreboardIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M16 13V7M32 13V7" fill="none" strokeWidth={sw(4)}/>
<rect x="7" y="13" width="34" height="25" rx="4" fill="#2A9D8F"/>
<rect x="24" y="13" width="17" height="25" rx="4" fill="#264653"/>
<path d="M12 19H19V31H12ZM30 31H36V19H30M30 25H35" fill="none" stroke="#FAEDCD" strokeWidth={sw(3)}/>

    </svg>
  );
});

ScoreboardIcon.displayName = 'ScoreboardIcon';

export default ScoreboardIcon;
