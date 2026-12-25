import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const HelicopterIcon = defineComponent({
  name: 'HelicopterIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M10 9H32M21 10V18M13 33V39M26 33V39M10 39H30', fill: 'none', 'stroke-width': sw(4) }));
      children.push(h('path', { d: 'M6 25C8 13 26 13 30 20L40 17V24L31 26Q27 37 12 33Q5 32 6 25Z', fill: '#2A9D8F' }));
      children.push(h('path', { d: 'M9 25Q11 18 19 18V26H9Z', fill: '#FAEDCD', stroke: 'none' }));
      children.push(h('path', { d: 'M39 13L41 26', fill: 'none', stroke: '#E76F51', 'stroke-width': sw(4) }));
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

export default HelicopterIcon;
