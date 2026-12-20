import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SlidesIcon = defineComponent({
  name: 'SlidesIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('rect', { x: '8', y: '9', width: '32', height: '22', rx: '3', fill: '#FAEDCD' }));
      children.push(h('rect', { x: '13', y: '14', width: '14', height: '12', rx: '2', fill: '#E76F51' }));
      children.push(h('path', { d: 'M31 16 H37 M31 21 H37 M31 26 H35', stroke: '#264653', 'stroke-width': sw(2.2), fill: 'none' }));
      children.push(h('path', { d: 'M24 31 V39 M17 41 H31', stroke: '#8B5E3C', 'stroke-width': sw(3), fill: 'none' }));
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

export default SlidesIcon;
