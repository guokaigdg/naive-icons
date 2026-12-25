import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const LabelMakerIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<path d="M6 13Q6 9 12 9H25Q32 10 31 16L29 25H24L26 39H12L11 26Q6 25 6 20Z" fill="#E9C46A"/>
<path d="M28 14H41Q38 23 42 28H31Q27 26 28 14Z" fill="#FAEDCD" strokeWidth={sw(2.7)}/>
<rect x="11" y="14" width="11" height="7" rx="2" fill="#264653" strokeWidth={sw(2.4)}/>
<path d="M32 19H36M33 23H36M16 30H20" fill="none" strokeWidth={sw(2.4)}/>

    </svg>
  );
});

LabelMakerIcon.displayName = 'LabelMakerIcon';

export default LabelMakerIcon;
