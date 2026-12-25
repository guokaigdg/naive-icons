import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const QuoteIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M6 20Q6 13 20 13V24Q20 35 8 37L13 27H6Z" fill="#2A9D8F"/>
<path d="M26 20Q26 13 40 13V24Q40 35 28 37L33 27H26Z" fill="#E76F51"/>

    </svg>
  );
});

QuoteIcon.displayName = 'QuoteIcon';

export default QuoteIcon;
