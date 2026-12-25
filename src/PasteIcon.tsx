import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const PasteIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<rect x="8" y="9" width="30" height="33" rx="5" fill="#2A9D8F"/>
<rect x="15" y="6" width="15" height="8" rx="3" fill="#E9C46A"/>
<path d="M16 23H30M16 32H25" fill="none" stroke="#FAEDCD" strokeWidth={sw(4)}/>

    </svg>
  );
});

PasteIcon.displayName = 'PasteIcon';

export default PasteIcon;
