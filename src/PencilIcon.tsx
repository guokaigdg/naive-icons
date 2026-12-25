import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const PencilIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M13 28L29 12L36 19L21 35L9 39Z" fill="#E9C46A"/>
<path d="M29 12L34 7L41 14L36 19Z" fill="#E76F51"/>
<path d="M12 32L18 36L10 38Z" fill="#264653" stroke="none"/>
<path d="M15 27L22 23" fill="none" strokeWidth={sw(3)}/>

    </svg>
  );
});

PencilIcon.displayName = 'PencilIcon';

export default PencilIcon;
