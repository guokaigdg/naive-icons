import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const MosqueIcon = defineComponent({
  name: 'MosqueIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('rect', { x: '9', y: '19', width: '29', height: '21', rx: '2', fill: '#2A9D8F' }));
      children.push(h('path', { d: 'M11 21Q10 14 22 8Q36 14 33 21Z', fill: '#E9C46A' }));
      children.push(h('path', { d: 'M39 7V40M36 11H42', fill: 'none', 'stroke-width': sw(3) }));
      children.push(h('path', { d: 'M17 38V29Q22 22 27 29V38Z', fill: '#FAEDCD', stroke: 'none' }));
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

export default MosqueIcon;
