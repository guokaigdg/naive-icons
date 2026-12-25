import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const FileZipIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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
<rect x="15" y="14" width="14" height="4" rx="1" fill="#264653" stroke="none"/>
<path d="M22 18V30M18 22H26M18 26H26" fill="none" stroke={props.color ?? '#2A2A2A'} strokeWidth={sw(3)}/>
<circle cx="22" cy="33" r="4" fill="#E76F51"/>

    </svg>
  );
});

FileZipIcon.displayName = 'FileZipIcon';

export default FileZipIcon;
