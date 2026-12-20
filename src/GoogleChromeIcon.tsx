import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const GoogleChromeIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M24 24 L40.63 14.4 A19.2 19.2 0 0 0 7.37 14.4 Z" fill="#E76F51" stroke="none"/>
<path d="M24 24 L40.63 14.4 A19.2 19.2 0 0 1 24 43.2 Z" fill="#E9C46A" stroke="none"/>
<path d="M24 24 L24 43.2 A19.2 19.2 0 0 1 7.37 14.4 Z" fill="#588157" stroke="none"/>
<circle cx="24" cy="24" r="8.45" fill="#FAEDCD" stroke="none"/>
<circle cx="24" cy="24" r="6.53" fill="#4A8FD4"/>
<circle cx="24" cy="24" r="19.2" fill="none"/>

    </svg>
  );
});

GoogleChromeIcon.displayName = 'GoogleChromeIcon';

export default GoogleChromeIcon;
