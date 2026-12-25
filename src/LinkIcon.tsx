import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const LinkIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M19 15H15C3 15 3 33 15 33H19M29 15H33C45 15 45 33 33 33H29" fill="none" stroke="#264653" strokeWidth={sw(4.5)}/>
<path d="M16 24H32" fill="none" stroke="#2A9D8F" strokeWidth={sw(5)}/>

    </svg>
  );
});

LinkIcon.displayName = 'LinkIcon';

export default LinkIcon;
