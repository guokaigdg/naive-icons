import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const PotatoIcon = defineComponent({
  name: 'PotatoIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M7 28C5 15 19 17 24 11C30 5 41 10 41 20C41 29 28 41 20 40Q8 41 7 28Z', fill: '#E9C46A' }));
      children.push(h('circle', { cx: '14', cy: '28', r: '2', fill: '#8B5E3C', stroke: 'none' }));
      children.push(h('circle', { cx: '25', cy: '32', r: '2', fill: '#8B5E3C', stroke: 'none' }));
      children.push(h('circle', { cx: '23', cy: '23', r: '2', fill: '#8B5E3C', stroke: 'none' }));
      children.push(h('circle', { cx: '34', cy: '18', r: '2', fill: '#8B5E3C', stroke: 'none' }));
      children.push(h('path', { d: 'M17 21Q23 20 27 15', fill: 'none', stroke: '#FAEDCD', 'stroke-width': sw(3) }));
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

export default PotatoIcon;
