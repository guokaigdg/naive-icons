import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const FileLockIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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
<path d="M20 29V25Q24 20 28 25V29" fill="none" strokeWidth={sw(3)}/>
<rect x="17" y="27" width="17" height="9" rx="3" fill="#E76F51"/>

    </svg>
  );
});

FileLockIcon.displayName = 'FileLockIcon';

export default FileLockIcon;
