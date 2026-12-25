import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ShareIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M12 24L34 12M12 24L34 36" fill="none" strokeWidth={sw(4)}/>
<circle cx="12" cy="24" r="7" fill="#2A9D8F"/>
<circle cx="35" cy="12" r="7" fill="#E9C46A"/>
<circle cx="35" cy="36" r="7" fill="#E76F51"/>

    </svg>
  );
});

ShareIcon.displayName = 'ShareIcon';

export default ShareIcon;
