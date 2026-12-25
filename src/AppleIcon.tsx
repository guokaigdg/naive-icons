import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const AppleIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M24 15C5 10 4 26 15 39Q19 43 24 39Q30 43 35 37C45 21 39 12 24 15Z" fill="#E76F51"/>
<path d="M24 17L20 8" fill="none" strokeWidth={sw(3)}/>
<path d="M24 13Q25 4 37 7Q35 9 24 13Z" fill="#588157" stroke="none"/>
<path d="M14 28Q11 19 19 20" fill="none" stroke="#FAEDCD" strokeWidth={sw(3)}/>

    </svg>
  );
});

AppleIcon.displayName = 'AppleIcon';

export default AppleIcon;
