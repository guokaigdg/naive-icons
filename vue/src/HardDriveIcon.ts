import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const HardDriveIcon = defineComponent({
  name: 'HardDriveIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('rect', { x: '9', y: '7', width: '30', height: '34', rx: '5', fill: '#264653' }));
      children.push(h('circle', { cx: '24', cy: '20', r: '14', fill: '#2A9D8F' }));
      children.push(h('circle', { cx: '24', cy: '20', r: '4', fill: '#FAEDCD', stroke: 'none' }));
      children.push(h('path', { d: 'M24 20L31 29', fill: 'none', 'stroke-width': sw(4) }));
      children.push(h('circle', { cx: '16', cy: '35', r: '2', fill: '#E76F51', stroke: 'none' }));
      children.push(h('circle', { cx: '33', cy: '35', r: '2', fill: '#E76F51', stroke: 'none' }));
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

export default HardDriveIcon;
