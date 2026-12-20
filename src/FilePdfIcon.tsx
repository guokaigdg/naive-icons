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

<path d="M12 6 L12 42 L36 42 L36 18 L24 6 Z" fill="#FAEDCD"/>
<path d="M24 6 L24 18 L36 18" fill="#F4A6A4"/>
<rect x="16" y="23" width="16" height="13" rx="2" fill="#E76F51" stroke="none"/>
<path d="M20 33 L20 25.5 L25 25.5 C28.2 25.5 28.2 30 25 30 L20 30" fill="none" stroke="#FAEDCD" strokeWidth={sw(2.5)}/>

    </svg>
  );
});

FilePdfIcon.displayName = 'FilePdfIcon';

export default FilePdfIcon;
