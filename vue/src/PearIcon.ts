import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const PearIcon = defineComponent({
  name: 'PearIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M24 11C15 11 19 20 13 24C1 39 31 48 37 34C40 23 30 21 31 15Q30 11 24 11Z', fill: '#E9C46A' }));
      children.push(h('path', { d: 'M24 12L21 6', fill: 'none', 'stroke-width': sw(3) }));
      children.push(h('path', { d: 'M24 11Q30 3 37 8Q32 14 24 11Z', fill: '#588157', stroke: 'none' }));
      children.push(h('path', { d: 'M17 28L16 31', fill: 'none', stroke: '#FAEDCD', 'stroke-width': sw(3) }));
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

export default PearIcon;
