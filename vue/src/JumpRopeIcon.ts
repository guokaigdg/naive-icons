import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const JumpRopeIcon = defineComponent({
  name: 'JumpRopeIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M9 18V25C9 46 39 46 39 25V18', fill: 'none', stroke: '#2A9D8F', 'stroke-width': sw(4) }));
      children.push(h('rect', { x: '6', y: '10', width: '9', height: '13', rx: '3', fill: '#E9C46A' }));
      children.push(h('rect', { x: '33', y: '9', width: '9', height: '14', rx: '3', fill: '#E76F51' }));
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

export default JumpRopeIcon;
