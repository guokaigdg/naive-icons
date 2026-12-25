import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ListCheckIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M21 11H40M21 24H40M21 37H40" fill="none" strokeWidth={sw(4)}/>
<path d="M6 11L9 14L15 7M6 24L9 27L15 20M6 37L9 40L15 33" fill="none" stroke="#2A9D8F" strokeWidth={sw(4)}/>

    </svg>
  );
});

ListCheckIcon.displayName = 'ListCheckIcon';

export default ListCheckIcon;
