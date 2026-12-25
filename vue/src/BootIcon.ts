import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const BootIcon = defineComponent({
  name: 'BootIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M9 11H27V21Q27 25 34 26Q42 27 42 35H7Q7 29 9 25Z', fill: '#8B5E3C' }));
      children.push(h('rect', { x: '8', y: '6', width: '21', height: '8', rx: '3', fill: '#E9C46A' }));
      children.push(h('path', { d: 'M7 34H42V39Q42 41 38 41H24L20 39H18V41H7Z', fill: '#264653' }));
      children.push(h('path', { d: 'M21 20L27 19M23 25L29 24', fill: 'none', stroke: '#FAEDCD', 'stroke-width': sw(3) }));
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

export default BootIcon;
