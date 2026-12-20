import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const PeachIcon = defineComponent({
  name: 'PeachIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M 24 15 C 21 11 16 10 12 13 C 7 16 7 23 9 29 C 12 36 18 40 24 40 C 30 40 36 36 39 29 C 41 23 41 16 36 13 C 32 10 27 11 24 15 Z', fill: '#F4A6A4' }));
      children.push(h('path', { d: 'M 24 16 C 23.5 20 23.5 24 24 27', stroke: props.color ?? '#2A2A2A', 'stroke-width': sw(2), fill: 'none' }));
      children.push(h('path', { d: 'M 24.5 14 C 26 9 31 5 37 5.5 C 38 11 33 15 24.5 14 Z', fill: '#588157' }));
      children.push(h('path', { d: 'M 24 14 C 24 11 23 9 23 8', stroke: '#8B5E3C', 'stroke-width': sw(2.5), fill: 'none' }));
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

export default PeachIcon;
