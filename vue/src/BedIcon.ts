import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const BedIcon = defineComponent({
  name: 'BedIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M7 40V10M41 39V26', fill: 'none', 'stroke-width': sw(4) }));
      children.push(h('rect', { x: '8', y: '14', width: '12', height: '11', rx: '4', fill: '#FAEDCD' }));
      children.push(h('path', { d: 'M20 25V17H34Q41 17 41 25Z', fill: '#2A9D8F' }));
      children.push(h('rect', { x: '6', y: '25', width: '35', height: '9', rx: '2', fill: '#E9C46A' }));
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

export default BedIcon;
