import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const BusinessCardIcon = defineComponent({
  name: 'BusinessCardIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('rect', { x: '7', y: '9', width: '31', height: '23', rx: '3', fill: '#2A9D8F', transform: 'rotate(-11 21 20)' }));
      children.push(h('rect', { x: '11', y: '16', width: '31', height: '23', rx: '3', fill: '#FAEDCD' }));
      children.push(h('circle', { cx: '19', cy: '25', r: '3.5', fill: '#E76F51', stroke: 'none' }));
      children.push(h('path', { d: 'M27 24H36M17 32H35', fill: 'none', 'stroke-width': sw(2.7) }));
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

export default BusinessCardIcon;
