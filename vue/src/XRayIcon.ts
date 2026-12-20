import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const XRayIcon = defineComponent({
  name: 'XRayIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('rect', { x: '9', y: '5', width: '30', height: '38', rx: '3', fill: '#264653' }));
      children.push(h('path', { d: 'M24 11v26', stroke: '#FAEDCD', 'stroke-width': sw(3) }));
      children.push(h('path', { d: 'M24 16c-4 0-7 2-8.5 5M24 16c4 0 7 2 8.5 5M24 22.5c-4 0-7 2-8.5 5M24 22.5c4 0 7 2 8.5 5M24 29c-3.5 0-6 1.5-7.5 4M24 29c3.5 0 6 1.5 7.5 4', stroke: '#FAEDCD', 'stroke-width': sw(2.6) }));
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

export default XRayIcon;
