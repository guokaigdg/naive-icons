import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SleepyIcon = defineComponent({
  name: 'SleepyIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('circle', { cx: '21', cy: '25', r: '16', fill: '#E9C46A' }));
      children.push(h('path', { d: 'M10 23Q14 27 18 23M24 23Q28 27 32 23', fill: 'none', 'stroke-width': sw(3) }));
      children.push(h('ellipse', { cx: '21', cy: '30', rx: '3', ry: '4', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('path', { d: 'M30 9H40L30 17H40', fill: 'none', stroke: '#2A9D8F', 'stroke-width': sw(3) }));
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

export default SleepyIcon;
