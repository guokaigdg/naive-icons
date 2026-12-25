import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const CarrotIcon = defineComponent({
  name: 'CarrotIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M26 18Q19 10 27 5Q32 6 30 13Q37 3 40 9Q41 12 35 16Q44 14 43 20Q40 24 30 22Z', fill: '#588157', stroke: 'none' }));
      children.push(h('path', { d: 'M7 37Q14 19 21 15C29 9 40 20 33 28Q27 35 11 41Q5 43 7 37Z', fill: '#E76F51' }));
      children.push(h('path', { d: 'M18 19L22 23M23 35L20 31', fill: 'none', stroke: '#8B5E3C', 'stroke-width': sw(3) }));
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

export default CarrotIcon;
