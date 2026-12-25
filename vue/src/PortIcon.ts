import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const PortIcon = defineComponent({
  name: 'PortIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M11 8V38M7 12H34V20M17 12L11 19', fill: 'none', 'stroke-width': sw(4) }));
      children.push(h('rect', { x: '8', y: '20', width: '27', height: '13', rx: '1', fill: '#E76F51' }));
      children.push(h('path', { d: 'M6 28H41L35 37H15Z', fill: '#264653' }));
      children.push(h('path', { d: 'M8 41Q15 37 23 41Q31 37 39 41', fill: 'none', stroke: '#2A9D8F', 'stroke-width': sw(4) }));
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

export default PortIcon;
