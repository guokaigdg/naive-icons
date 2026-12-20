import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const HelmetIcon = defineComponent({
  name: 'HelmetIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M9 28 C9 15 16 8 24 8 C32 8 39 15 39 28 Z', fill: '#E76F51' }));
      children.push(h('path', { d: 'M7 27 C7 25 9 24 11 24 H37 C39 24 41 25 41 28 C41 30 39 31 37 31 H11 C9 31 7 30 7 27 Z', fill: '#264653' }));
      children.push(h('path', { d: 'M18 15 C21 12 27 12 30 15', stroke: '#FAEDCD', 'stroke-width': sw(2.5), fill: 'none' }));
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

export default HelmetIcon;
