import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ServerIcon = defineComponent({
  name: 'ServerIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('rect', { x: '7', y: '8', width: '33', height: '14', rx: '4', fill: '#264653' }));
      children.push(h('rect', { x: '7', y: '26', width: '33', height: '14', rx: '4', fill: '#2A9D8F' }));
      children.push(h('circle', { cx: '14', cy: '15', r: '3', fill: '#FAEDCD', stroke: 'none' }));
      children.push(h('circle', { cx: '14', cy: '33', r: '3', fill: '#FAEDCD', stroke: 'none' }));
      children.push(h('path', { d: 'M22 15H33M22 33H33', fill: 'none', stroke: '#FAEDCD', 'stroke-width': sw(3) }));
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

export default ServerIcon;
