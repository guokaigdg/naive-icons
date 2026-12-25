import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const HttpRequestIcon = defineComponent({
  name: 'HttpRequestIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('rect', { x: '6', y: '12', width: '9', height: '25', rx: '2.5', fill: '#264653', 'stroke-width': sw(3) }));
      children.push(h('rect', { x: '33', y: '12', width: '9', height: '25', rx: '2.5', fill: '#E76F51', 'stroke-width': sw(3) }));
      children.push(h('path', { d: 'M18 17H30M25 12L30 17L25 22', fill: 'none', stroke: '#2A9D8F', 'stroke-width': sw(3.2) }));
      children.push(h('path', { d: 'M30 32H18M23 27L18 32L23 37', fill: 'none', stroke: '#8B5E3C', 'stroke-width': sw(3.2) }));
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

export default HttpRequestIcon;
