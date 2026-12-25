import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const DrumIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M8 16H40V34Q24 44 8 34Z" fill="#E76F51"/>
<ellipse cx="24" cy="16" rx="16" ry="6" fill="#E9C46A"/>
<path d="M8 22L16 35L24 23L32 35L40 22" fill="none" strokeWidth={sw(3)}/>
<path d="M10 7L22 15M38 7L29 16" fill="none" stroke="#8B5E3C" strokeWidth={sw(3)}/>

    </svg>
  );
});

DrumIcon.displayName = 'DrumIcon';

export default DrumIcon;
