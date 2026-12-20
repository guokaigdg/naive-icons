import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ShareIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<circle cx="13" cy="24" r="5.5" fill="#E76F51"/>
<circle cx="33" cy="11" r="5.5" fill="#2A9D8F"/>
<circle cx="33" cy="37" r="5.5" fill="#E9C46A"/>
<path d="M17.5 21.5 L 28.5 14" stroke={props.color ?? '#2A2A2A'} strokeWidth={sw(2.5)}/>
<path d="M17.5 26.5 L 28.5 34" stroke={props.color ?? '#2A2A2A'} strokeWidth={sw(2.5)}/>

    </svg>
  );
});

ShareIcon.displayName = 'ShareIcon';

export default ShareIcon;
