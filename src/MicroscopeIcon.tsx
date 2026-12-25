import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const MicroscopeIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M27 15C45 19 36 38 21 38M10 40H39M10 31H24" fill="none" strokeWidth={sw(4)}/>
<rect x="14" y="11" width="13" height="13" rx="3" fill="#2A9D8F"/>
<rect x="17" y="7" width="5" height="5" rx="1" fill="#264653"/>
<path d="M18 17H23" fill="none" stroke="#E9C46A" strokeWidth={sw(3)}/>

    </svg>
  );
});

MicroscopeIcon.displayName = 'MicroscopeIcon';

export default MicroscopeIcon;
