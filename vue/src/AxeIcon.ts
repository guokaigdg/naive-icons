import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const AxeIcon = defineComponent({
  name: 'AxeIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M31 14 V41', stroke: '#8B5E3C', 'stroke-width': sw(6), fill: 'none' }));
      children.push(h('path', { d: 'M31 7 C21 6 11 11 8 20 C14 19 21 23 25 29 L31 27 Z', fill: '#FAEDCD' }));
      children.push(h('rect', { x: '29', y: '8', width: '8', height: '18', rx: '3', fill: '#264653' }));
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

export default AxeIcon;
