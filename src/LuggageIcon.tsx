import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const LuggageIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M19 6V16M29 6V16M19 6H29M16 37V42M32 37V42" fill="none" strokeWidth={sw(4)}/>
<rect x="9" y="15" width="30" height="23" rx="5" fill="#E76F51"/>
<path d="M18 22V32M30 22V32" fill="none" stroke="#E9C46A" strokeWidth={sw(3)}/>

    </svg>
  );
});

LuggageIcon.displayName = 'LuggageIcon';

export default LuggageIcon;
