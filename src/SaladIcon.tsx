import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SaladIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M8 26 L40 26 C40 34 34 40 24 40 C14 40 8 34 8 26 Z" fill="#2A9D8F"/>
<path d="M14 26 C10 18 20 12 24 18 C28 10 38 16 34 26 Z" fill="#588157"/>
<circle cx="20" cy="23" r="2.5" fill="#E76F51" stroke="none"/>
<circle cx="30" cy="21" r="2.5" fill="#E9C46A" stroke="none"/>

    </svg>
  );
});

SaladIcon.displayName = 'SaladIcon';

export default SaladIcon;
