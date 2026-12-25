import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const YoyoIcon = defineComponent({
  name: 'YoyoIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M28 25L19 11C16 3 6 6 10 12Q13 16 19 11', fill: 'none', stroke: '#264653', 'stroke-width': sw(3.5) }));
      children.push(h('ellipse', { cx: '23', cy: '30', rx: '11', ry: '12', fill: '#2A9D8F' }));
      children.push(h('ellipse', { cx: '31', cy: '29', rx: '9', ry: '13', fill: '#E9C46A' }));
      children.push(h('ellipse', { cx: '32', cy: '29', rx: '5', ry: '7', fill: '#2A9D8F', stroke: 'none' }));
      children.push(h('circle', { cx: '32', cy: '29', r: '2', fill: '#2A2A2A', stroke: 'none' }));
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

export default YoyoIcon;
