import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const NotebookIcon = defineComponent({
  name: 'NotebookIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('rect', { x: '10', y: '7', width: '29', height: '34', rx: '4', fill: '#2A9D8F' }));
      children.push(h('rect', { x: '20', y: '13', width: '14', height: '8', rx: '2', fill: '#E9C46A', stroke: 'none' }));
      children.push(h('path', { d: 'M7 15H14M7 24H14M7 33H14', fill: 'none', 'stroke-width': sw(3) }));
      children.push(h('path', { d: 'M30 31V41', fill: 'none', stroke: '#F4A6A4', 'stroke-width': sw(4) }));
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

export default NotebookIcon;
