import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const LungsIcon = defineComponent({
  name: 'LungsIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('rect', { x: '21', y: '7', width: '6', height: '9', rx: '3', fill: '#FAEDCD' }));
      children.push(h('path', { d: 'M24 15 L19 22 M24 15 L29 22', stroke: '#264653', 'stroke-width': sw(3), fill: 'none' }));
      children.push(h('path', { d: 'M19 20 C13 20 9 27 9 33 C9 39 14 42 19 40 C22 39 22 34 22 29 V22 Z', fill: '#F4A6A4' }));
      children.push(h('path', { d: 'M29 20 C35 20 39 27 39 33 C39 39 34 42 29 40 C26 39 26 34 26 29 V22 Z', fill: '#F4A6A4' }));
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

export default LungsIcon;
