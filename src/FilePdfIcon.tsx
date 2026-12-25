import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const FilePdfIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M10 9Q10 6 14 6H28L39 17V39Q39 42 35 42H14Q10 42 10 38Z" fill="#FAEDCD"/>
<path d="M28 6V17H39Z" fill="#E9C46A"/>
<rect x="6" y="22" width="34" height="17" rx="3" fill="#E76F51" stroke="none"/>
<path d="M10 35V26H13Q19 29 13 31H10M20 35V26H22C29 26 29 35 22 35ZM31 35V26H36M31 31H35" fill="none" stroke="#FFFFFF" strokeWidth={sw(2.3)}/>

    </svg>
  );
});

FilePdfIcon.displayName = 'FilePdfIcon';

export default FilePdfIcon;
