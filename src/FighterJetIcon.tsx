import { forwardRef } from 'react';
import type { IconProps } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const FighterJetIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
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

<g transform="rotate(37 24 24)">
<path d="M24 1Q28 5 28 16L41 29V32L28 27L27 36L32 40V42L24 39L16 42V40L21 36L20 27L7 32V29L20 16Q20 5 24 1Z" fill="#264653"/>
<path d="M24 11V18" fill="none" stroke="#FAEDCD" strokeWidth={sw(3)}/>
<path d="M24 35V42" fill="none" stroke="#E76F51" strokeWidth={sw(3)}/>
</g>

    </svg>
  );
});

FighterJetIcon.displayName = 'FighterJetIcon';

export default FighterJetIcon;
