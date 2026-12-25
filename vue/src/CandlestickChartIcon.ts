import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const CandlestickChartIcon = defineComponent({
  name: 'CandlestickChartIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M13 7V39M25 8V33M36 16V42', fill: 'none', 'stroke-width': sw(3) }));
      children.push(h('rect', { x: '8', y: '13', width: '10', height: '18', rx: '3', fill: '#2A9D8F' }));
      children.push(h('rect', { x: '20', y: '11', width: '10', height: '12', rx: '2', fill: '#E76F51' }));
      children.push(h('rect', { x: '31', y: '21', width: '10', height: '14', rx: '3', fill: '#2A9D8F' }));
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

export default CandlestickChartIcon;
