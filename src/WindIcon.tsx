import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const WindIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M10 7V41M6 41H15" fill="none" strokeWidth={sw(3.5)}/>
<path d="M11 13L20 9L42 19L39 28L16 23L10 18Z" fill="#E76F51"/>
<path d="M27 14L24 23M35 18L33 25" fill="none" stroke="#FAEDCD" strokeWidth={sw(3)}/>
<path d="M20 31H33M26 38H41" fill="none" stroke="#2A9D8F" strokeWidth={sw(3)}/>

    </svg>
  );
});

WindIcon.displayName = 'WindIcon';

export default WindIcon;
