import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const FileSearchIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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
<path d="M27 32L32 37" fill="none" stroke="#264653" strokeWidth={sw(4)}/>
<circle cx="22" cy="27" r="6" fill="#2A9D8F"/>

    </svg>
  );
});

FileSearchIcon.displayName = 'FileSearchIcon';

export default FileSearchIcon;
