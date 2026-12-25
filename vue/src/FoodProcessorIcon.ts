import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const FoodProcessorIcon = defineComponent({
  name: 'FoodProcessorIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M7 40V11Q7 7 11 7H21V35H37Q41 35 41 40Z', fill: '#E76F51' }));
      children.push(h('path', { d: 'M17 20H42L39 31Q38 35 32 35H25Q19 35 17 20Z', fill: '#FAEDCD' }));
      children.push(h('rect', { x: '15', y: '14', width: '27', height: '7', rx: '2', fill: '#264653' }));
      children.push(h('rect', { x: '24', y: '7', width: '10', height: '7', rx: '2', fill: '#2A9D8F' }));
      children.push(h('path', { d: 'M30 22V29L25 27M30 29L34 28', fill: 'none', 'stroke-width': sw(2.5) }));
      children.push(h('circle', { cx: '14', cy: '14', r: '2.7', fill: '#FAEDCD', stroke: 'none' }));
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

export default FoodProcessorIcon;
