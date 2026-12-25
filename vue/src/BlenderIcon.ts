import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const BlenderIcon = defineComponent({
  name: 'BlenderIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M33 11Q45 10 40 21Q38 25 31 25', fill: 'none', 'stroke-width': sw(3) }));
      children.push(h('path', { d: 'M10 10H34L31 30H15Z', fill: '#FAEDCD' }));
      children.push(h('path', { d: 'M14 18Q23 22 31 17L29 29H17Z', fill: '#E76F51', stroke: 'none' }));
      children.push(h('rect', { x: '11', y: '29', width: '23', height: '12', rx: '3', fill: '#2A9D8F' }));
      children.push(h('path', { d: 'M9 9H35', fill: 'none', 'stroke-width': sw(4) }));
      children.push(h('circle', { cx: '22', cy: '35', r: '3', fill: '#FAEDCD', stroke: 'none' }));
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

export default BlenderIcon;
