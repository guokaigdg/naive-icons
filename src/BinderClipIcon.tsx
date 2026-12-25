import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const BinderClipIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M13 24L19 17L17 11C16 4 32 4 31 11L29 17L35 24" fill="none" strokeWidth={sw(3)}/>
<path d="M8 21H40L36 35H12Z" fill="#E76F51"/>
<path d="M6 22H12M36 22H42" fill="none" strokeWidth={sw(3)}/>
<path d="M13 23L19 28L17 36Q16 42 24 42Q32 42 31 36L29 28L35 23" fill="none" strokeWidth={sw(2.7)}/>

    </svg>
  );
});

BinderClipIcon.displayName = 'BinderClipIcon';

export default BinderClipIcon;
