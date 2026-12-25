import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const KebabIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M9 39L39 9" fill="none" stroke="#8B5E3C" strokeWidth={sw(4)}/>
<rect x="10" y="23" width="14" height="13" rx="3" fill="#E76F51"/>
<rect x="19" y="21" width="15" height="9" rx="4" fill="#588157"/>
<rect x="21" y="10" width="14" height="13" rx="4" fill="#E9C46A"/>

    </svg>
  );
});

KebabIcon.displayName = 'KebabIcon';

export default KebabIcon;
