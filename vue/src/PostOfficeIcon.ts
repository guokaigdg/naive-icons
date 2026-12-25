import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const PostOfficeIcon = defineComponent({
  name: 'PostOfficeIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M9 16H39V40H9Z', fill: '#E9C46A' }));
      children.push(h('path', { d: 'M6 40H42', fill: 'none', stroke: '#264653', 'stroke-width': sw(4) }));
      children.push(h('rect', { x: '19', y: '27', width: '10', height: '13', rx: '1', fill: '#264653', stroke: 'none' }));
      children.push(h('path', { d: 'M14 28V33M34 28V33', fill: 'none', stroke: '#2A9D8F', 'stroke-width': sw(3) }));
      children.push(h('rect', { x: '12', y: '7', width: '24', height: '16', rx: '3', fill: '#FAEDCD' }));
      children.push(h('path', { d: 'M14 10L24 17L34 10', fill: 'none', 'stroke-width': sw(2.6) }));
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

export default PostOfficeIcon;
