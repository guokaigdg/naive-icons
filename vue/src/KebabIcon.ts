import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const KebabIcon = defineComponent({
  name: 'KebabIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M9 39L39 9', fill: 'none', stroke: '#8B5E3C', 'stroke-width': sw(4) }));
      children.push(h('rect', { x: '10', y: '23', width: '14', height: '13', rx: '3', fill: '#E76F51' }));
      children.push(h('rect', { x: '19', y: '21', width: '15', height: '9', rx: '4', fill: '#588157' }));
      children.push(h('rect', { x: '21', y: '10', width: '14', height: '13', rx: '4', fill: '#E9C46A' }));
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

export default KebabIcon;
