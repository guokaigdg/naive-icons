import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const CastleIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M7 12H13V18H18V12H22L26 12V18H33V12H41V41H7Z" fill="#FAEDCD"/>
<path d="M18 41V32Q24 22 30 32V41Z" fill="#264653"/>
<circle cx="14" cy="24" r="2" fill="#2A2A2A" stroke="none"/>
<circle cx="34" cy="24" r="2" fill="#2A2A2A" stroke="none"/>
<path d="M24 12V6H31" fill="none" stroke="#E76F51" strokeWidth={sw(4)}/>

    </svg>
  );
});

CastleIcon.displayName = 'CastleIcon';

export default CastleIcon;
