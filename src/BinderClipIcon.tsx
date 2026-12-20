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

<path d="M14 16 L34 16 L34 40 C34 41.4 33 42 31.5 42 L16.5 42 C15 42 14 41.4 14 40 Z" fill="#264653"/>
<path d="M18 16 L18 11 C18 8.5 22 8.5 22 11 L22 16" fill="none" stroke={props.color ?? '#2A2A2A'} strokeWidth={sw(2.5)}/>
<path d="M26 16 L26 11 C26 8.5 30 8.5 30 11 L30 16" fill="none" stroke={props.color ?? '#2A2A2A'} strokeWidth={sw(2.5)}/>
<path d="M17 23 L31 23" stroke="#FAEDCD" strokeWidth={sw(2)}/>

    </svg>
  );
});

BinderClipIcon.displayName = 'BinderClipIcon';

export default BinderClipIcon;
