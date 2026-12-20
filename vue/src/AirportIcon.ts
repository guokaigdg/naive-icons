import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const AirportIcon = defineComponent({
  name: 'AirportIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M24 6 C26 6 27 8 27 11 V19 L40 27 C42 28 41 31 39 30 L27 25 V34 L32 38 C33 39 32 41 30 40 L24 38 L18 40 C16 41 15 39 16 38 L21 34 V25 L9 30 C7 31 6 28 8 27 L21 19 V11 C21 8 22 6 24 6 Z', fill: '#264653' }));
      children.push(h('path', { d: 'M24 12 V22', stroke: '#2A9D8F', 'stroke-width': sw(2.6), fill: 'none' }));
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

export default AirportIcon;
