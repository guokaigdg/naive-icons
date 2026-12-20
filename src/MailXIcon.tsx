import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const MailXIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="6" y="13" width="36" height="24" rx="3" fill="#F4A6A4"/>
<path d="M8 15 L24 28 L40 15" stroke={props.color ?? '#2A2A2A'} fill="none"/>
<circle cx="37" cy="11" r="5.5" fill="#E76F51"/>
<path d="M34.8 8.8 L39.2 13.2 M39.2 8.8 L34.8 13.2" stroke="#FFFFFF" strokeWidth={sw(2)} fill="none"/>

    </svg>
  );
});

MailXIcon.displayName = 'MailXIcon';

export default MailXIcon;
