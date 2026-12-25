import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const RouterIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M12 10V25M36 10V25" fill="none" strokeWidth={sw(4)}/>
<rect x="6" y="22" width="34" height="16" rx="5" fill="#264653"/>
<circle cx="13" cy="30" r="2" fill="#E9C46A" stroke="none"/>
<circle cx="20" cy="30" r="2" fill="#E9C46A" stroke="none"/>
<path d="M28 30H34" fill="none" stroke="#FAEDCD" strokeWidth={sw(3)}/>
<path d="M18 14Q24 8 30 14M22 18Q24 16 26 18" fill="none" stroke="#2A9D8F" strokeWidth={sw(3)}/>

    </svg>
  );
});

RouterIcon.displayName = 'RouterIcon';

export default RouterIcon;
