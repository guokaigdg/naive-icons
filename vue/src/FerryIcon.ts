import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const FerryIcon = defineComponent({
  name: 'FerryIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M10 27V15H38V27Z', fill: '#FAEDCD' }));
      children.push(h('path', { d: 'M7 26L24 21L41 26L36 37H12Z', fill: '#E76F51' }));
      children.push(h('path', { d: 'M24 36V24M18 13V8H30V13', fill: 'none', 'stroke-width': sw(3) }));
      children.push(h('rect', { x: '14', y: '17', width: '20', height: '3', rx: '1', fill: '#264653', stroke: 'none' }));
      children.push(h('path', { d: 'M8 41Q15 37 24 41Q33 37 40 41', fill: 'none', stroke: '#2A9D8F', 'stroke-width': sw(3) }));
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

export default FerryIcon;
