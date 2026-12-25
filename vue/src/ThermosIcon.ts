import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ThermosIcon = defineComponent({
  name: 'ThermosIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M31 14Q43 12 40 24L37 29', fill: 'none', 'stroke-width': sw(3.5) }));
      children.push(h('path', { d: 'M16 12H30V18Q34 20 34 26V38Q34 42 30 42H15Q11 42 11 38V26Q11 20 16 18Z', fill: '#2A9D8F' }));
      children.push(h('rect', { x: '13', y: '6', width: '19', height: '10', rx: '3', fill: '#E9C46A' }));
      children.push(h('path', { d: 'M17 25V34', fill: 'none', stroke: '#FAEDCD', 'stroke-width': sw(3) }));
      children.push(h('path', { d: 'M14 36H31', fill: 'none', stroke: '#264653', 'stroke-width': sw(4) }));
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

export default ThermosIcon;
