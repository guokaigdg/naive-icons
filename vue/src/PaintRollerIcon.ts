import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const PaintRollerIcon = defineComponent({
  name: 'PaintRollerIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M36 14H41V23L22 27V34', fill: 'none', 'stroke-width': sw(4) }));
      children.push(h('rect', { x: '7', y: '10', width: '27', height: '11', rx: '4', fill: '#2A9D8F' }));
      children.push(h('rect', { x: '17', y: '30', width: '10', height: '12', rx: '3', fill: '#8B5E3C' }));
      children.push(h('path', { d: 'M13 15H21', fill: 'none', stroke: '#FAEDCD', 'stroke-width': sw(3) }));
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

export default PaintRollerIcon;
