import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const JackhammerIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M7 11H41M24 34V42" fill="none" strokeWidth={sw(5)}/>
<rect x="13" y="10" width="22" height="16" rx="4" fill="#2A9D8F"/>
<rect x="18" y="25" width="12" height="9" rx="2" fill="#E9C46A"/>
<path d="M20 17H28" fill="none" stroke="#264653" strokeWidth={sw(3)}/>

    </svg>
  );
});

JackhammerIcon.displayName = 'JackhammerIcon';

export default JackhammerIcon;
