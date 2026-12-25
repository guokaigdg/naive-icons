import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const IvDripIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M24 11V6M19 6H29M24 32V37Q24 42 31 42H37" fill="none" strokeWidth={sw(3)}/>
<rect x="13" y="10" width="22" height="23" rx="5" fill="#FAEDCD"/>
<path d="M15 21Q24 25 33 20V28Q33 31 29 31H19Q15 31 15 28Z" fill="#2A9D8F" stroke="none"/>
<path d="M24 14V20M21 17H27" fill="none" stroke="#E76F51" strokeWidth={sw(3)}/>

    </svg>
  );
});

IvDripIcon.displayName = 'IvDripIcon';

export default IvDripIcon;
