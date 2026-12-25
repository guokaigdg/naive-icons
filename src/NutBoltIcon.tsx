import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const NutBoltIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<g transform="rotate(35 24 24)">
<path d="M19 14H29V40H19Z" fill="#264653"/>
<rect x="14" y="8" width="20" height="8" rx="2" fill="#E9C46A"/>
<path d="M21 36L27 34M21 22L27 20" fill="none" stroke="#FAEDCD" strokeWidth={sw(2.5)}/>
<path d="M14 25H34L36 30H12Z" fill="#2A9D8F"/>
</g>

    </svg>
  );
});

NutBoltIcon.displayName = 'NutBoltIcon';

export default NutBoltIcon;
