import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const MarketIcon = defineComponent({
  name: 'MarketIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M10 15V32M38 15V32', fill: 'none', stroke: '#8B5E3C', 'stroke-width': sw(3.5) }));
      children.push(h('path', { d: 'M6 17L12 8H36L42 17Q36 22 30 17Q24 23 18 17Q12 22 6 17Z', fill: '#E9C46A' }));
      children.push(h('circle', { cx: '17', cy: '26', r: '5', fill: '#588157', stroke: 'none' }));
      children.push(h('circle', { cx: '28', cy: '26', r: '6', fill: '#E76F51', stroke: 'none' }));
      children.push(h('path', { d: 'M7 30H41L37 40H11Z', fill: '#8B5E3C' }));
      children.push(h('path', { d: 'M16 35H31', fill: 'none', stroke: '#FAEDCD', 'stroke-width': sw(2.5) }));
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

export default MarketIcon;
