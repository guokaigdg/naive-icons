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
      children.push(h('rect', { x: '7', y: '14', width: '12', height: '18', rx: '3', fill: '#264653' }));
      children.push(h('rect', { x: '29', y: '14', width: '12', height: '18', rx: '3', fill: '#E76F51' }));
      children.push(h('path', { d: 'M19 20 H29 M25 16 L29 20 L25 24', stroke: '#2A9D8F', 'stroke-width': sw(2.8), fill: 'none' }));
      children.push(h('path', { d: 'M29 28 H19 M23 24 L19 28 L23 32', stroke: '#E9C46A', 'stroke-width': sw(2.8), fill: 'none' }));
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
