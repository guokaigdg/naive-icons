import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ToasterIcon = defineComponent({
  name: 'ToasterIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M13 26V17C6 9 17 4 23 8C30 4 38 12 31 17V26Z', fill: '#E9C46A', 'stroke-width': sw(3) }));
      children.push(h('path', { d: 'M11 26V21C5 15 14 10 21 14C28 10 39 14 32 21V26Z', fill: '#FAEDCD', 'stroke-width': sw(3) }));
      children.push(h('path', { d: 'M13 37V41M31 37V41M37 27H42', fill: 'none', 'stroke-width': sw(3) }));
      children.push(h('rect', { x: '6', y: '21', width: '31', height: '17', rx: '5', fill: '#E76F51' }));
      children.push(h('path', { d: 'M13 26H23', fill: 'none', stroke: '#FAEDCD', 'stroke-width': sw(3) }));
      children.push(h('circle', { cx: '30', cy: '31', r: '2.5', fill: '#2A2A2A', stroke: 'none' }));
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

export default ToasterIcon;
