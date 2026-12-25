import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const WhistleIcon = defineComponent({
  name: 'WhistleIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M12 17C4 16 3 6 13 6Q19 6 21 13', fill: 'none', stroke: '#264653', 'stroke-width': sw(3) }));
      children.push(h('path', { d: 'M9 17Q17 9 25 16L41 32L34 40L23 29Q16 35 10 29Q4 24 9 17Z', fill: '#E76F51' }));
      children.push(h('circle', { cx: '17', cy: '23', r: '5.5', fill: '#FAEDCD', stroke: 'none' }));
      children.push(h('path', { d: 'M27 19L32 24L28.5 27.5L23.5 22.5Z', fill: '#2A2A2A', stroke: 'none' }));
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

export default WhistleIcon;
