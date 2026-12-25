import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const NoEntryIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M24 34V41M17 41H31" fill="none" strokeWidth={sw(5)}/>
<circle cx="24" cy="20" r="15" fill="#E76F51"/>
<rect x="13" y="18" width="22" height="5" rx="1" fill="#FFFFFF" stroke="none"/>

    </svg>
  );
});

NoEntryIcon.displayName = 'NoEntryIcon';

export default NoEntryIcon;
