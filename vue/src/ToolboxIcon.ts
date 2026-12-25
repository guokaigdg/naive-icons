import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ToolboxIcon = defineComponent({
  name: 'ToolboxIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M16 9H32V16M16 15V9', fill: 'none', 'stroke-width': sw(4) }));
      children.push(h('rect', { x: '7', y: '15', width: '34', height: '25', rx: '4', fill: '#E76F51' }));
      children.push(h('path', { d: 'M7 26H41', fill: 'none', 'stroke-width': sw(3) }));
      children.push(h('rect', { x: '19', y: '22', width: '11', height: '9', rx: '2', fill: '#E9C46A' }));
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

export default ToolboxIcon;
