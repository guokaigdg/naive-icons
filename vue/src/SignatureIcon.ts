import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SignatureIcon = defineComponent({
  name: 'SignatureIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M7 34 C11 27 14 30 13 34 C12 38 16 38 18 34 C21 28 24 22 28 25 C31 27 29 33 27 34 C31 34 34 30 37 30', stroke: props.color ?? '#2A2A2A', 'stroke-width': sw(3), fill: 'none' }));
      children.push(h('path', { d: 'M10 41 C18 40 30 41 38 40', stroke: props.color ?? '#2A2A2A', 'stroke-width': sw(2.5), fill: 'none' }));
      children.push(h('path', { d: 'M36 30 C37 27 40 24 41 23 C43 25 42 28 40 31 C39 32 37 31 36 30 Z', fill: '#264653', stroke: 'none' }));
      children.push(h('path', { d: 'M39 29 L41 25', stroke: '#FAEDCD', 'stroke-width': sw(1.5), fill: 'none' }));
      const labelled = Boolean(props.title || attrs['aria-label'] || attrs['aria-labelledby'] || attrs.role);
      return h(
        'svg',
        {
          viewBox: '0 0 48 48',
          xmlns: 'http://www.w3.org/2000/svg',
          fill: 'none',
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round',
          role: props.title ? 'img' : undefined,
          'aria-hidden': labelled ? undefined : true,
          ...normalizeIconProps({ ...props, ...attrs }),
        },
        children,
      );
    };
  },
});

export default SignatureIcon;
