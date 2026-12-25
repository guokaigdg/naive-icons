import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const FoxIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M7 10L20 16Q24 15 28 16L41 10L37 30L24 41L11 30Z" fill="#E76F51"/>
<path d="M12 30Q18 18 24 33Q26 27 36 30L24 39Z" fill="#FAEDCD" stroke="none"/>
<circle cx="17" cy="24" r="2" fill="#2A2A2A" stroke="none"/>
<circle cx="31" cy="24" r="2" fill="#2A2A2A" stroke="none"/>
<circle cx="24" cy="34" r="3" fill="#2A2A2A" stroke="none"/>

    </svg>
  );
});

FoxIcon.displayName = 'FoxIcon';

export default FoxIcon;
