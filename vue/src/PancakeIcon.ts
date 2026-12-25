import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const PancakeIcon = defineComponent({
  name: 'PancakeIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M10 29C1 33 7 41 24 41C41 41 47 33 38 29C46 25 41 19 37 19C44 13 33 9 24 9C15 9 4 13 11 19Q3 24 10 29Z', fill: '#E9C46A' }));
      children.push(h('path', { d: 'M11 19Q24 24 37 19M10 29Q24 35 38 29', fill: 'none', 'stroke-width': sw(3) }));
      children.push(h('path', { d: 'M12 15Q21 8 36 14Q38 18 30 18Q22 23 12 15Z', fill: '#8B5E3C', stroke: 'none' }));
      children.push(h('rect', { x: '17', y: '6', width: '13', height: '10', rx: '3', fill: '#FAEDCD', 'stroke-width': sw(3), transform: 'rotate(12 24 11)' }));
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

export default PancakeIcon;
