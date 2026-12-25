import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const HeadsetIcon = defineComponent({
  name: 'HeadsetIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M9 28V22C9 2 39 2 39 22V30Q39 40 28 40', fill: 'none', 'stroke-width': sw(4) }));
      children.push(h('rect', { x: '6', y: '20', width: '9', height: '14', rx: '4.5', fill: '#2A9D8F' }));
      children.push(h('rect', { x: '33', y: '20', width: '9', height: '14', rx: '4.5', fill: '#2A9D8F' }));
      children.push(h('rect', { x: '19', y: '36', width: '11', height: '7', rx: '3.5', fill: '#E76F51', stroke: 'none' }));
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

export default HeadsetIcon;
