import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ShowerIcon = defineComponent({
  name: 'ShowerIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M10 40V15C10 3 28 3 28 15', fill: 'none', 'stroke-width': sw(4) }));
      children.push(h('path', { d: 'M17 24Q18 14 28 14Q38 14 39 24Z', fill: '#2A9D8F' }));
      children.push(h('rect', { x: '15', y: '22.5', width: '26', height: '3.5', rx: '1.75', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('path', { d: 'M20 29Q26 37 20 37Q14 37 20 29M28 33Q34 42 28 42Q22 42 28 33M36 29Q42 37 36 37Q30 37 36 29Z', fill: '#2A9D8F', stroke: 'none' }));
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

export default ShowerIcon;
