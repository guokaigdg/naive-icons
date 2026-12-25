import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const YoyoIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M28 25L19 11C16 3 6 6 10 12Q13 16 19 11" fill="none" stroke="#264653" strokeWidth={sw(3.5)}/>
<ellipse cx="23" cy="30" rx="11" ry="12" fill="#2A9D8F"/>
<ellipse cx="31" cy="29" rx="9" ry="13" fill="#E9C46A"/>
<ellipse cx="32" cy="29" rx="5" ry="7" fill="#2A9D8F" stroke="none"/>
<circle cx="32" cy="29" r="2" fill="#2A2A2A" stroke="none"/>

    </svg>
  );
});

YoyoIcon.displayName = 'YoyoIcon';

export default YoyoIcon;
