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

<path d="M24 5 L27.2 12 L27.2 27 L24 32 L20.8 27 L20.8 12 Z" fill="#264653"/>
<path d="M20.8 15.5 L6.5 26.5 L6.5 30.5 L20.8 27 Z" fill="#E76F51"/>
<path d="M27.2 15.5 L41.5 26.5 L41.5 30.5 L27.2 27 Z" fill="#E76F51"/>
<path d="M20.8 28 L16 36 L20.8 34 Z" fill="#E76F51" strokeWidth={sw(2.2)}/>
<path d="M27.2 28 L32 36 L27.2 34 Z" fill="#E76F51" strokeWidth={sw(2.2)}/>
<circle cx="24" cy="13" r="2.2" fill="#FAEDCD" strokeWidth={sw(2.4)}/>

    </svg>
  );
});

FighterJetIcon.displayName = 'FighterJetIcon';

export default FighterJetIcon;
