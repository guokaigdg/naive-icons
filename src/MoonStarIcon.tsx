import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const MoonStarIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M27 7C4 10 3 40 24 41Q37 39 42 24C28 30 15 22 27 7Z" fill="#E9C46A"/>
<path d="M35 6L37 12L43 15L37 17L35 23L33 17L27 15L33 12Z" fill="#E76F51" stroke="none"/>

    </svg>
  );
});

MoonStarIcon.displayName = 'MoonStarIcon';

export default MoonStarIcon;
