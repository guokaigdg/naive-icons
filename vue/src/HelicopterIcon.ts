import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const HelicopterIcon = defineComponent({
  name: 'HelicopterIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M7 25 C7 18 13 14 21 14 C29 14 34 18 34 23 L42 21 L42 26 L33 29 C31 33 26 34 20 34 C12 34 7 31 7 25 Z', fill: '#2A9D8F' }));
      children.push(h('ellipse', { cx: '17', cy: '22', rx: '6', ry: '5', fill: '#FAEDCD', stroke: 'none' }));
      children.push(h('path', { d: 'M6 9 H42', stroke: '#264653', 'stroke-width': sw(3.5), fill: 'none' }));
      children.push(h('path', { d: 'M21 9 V14', stroke: '#264653', 'stroke-width': sw(3), fill: 'none' }));
      children.push(h('path', { d: 'M40 17 V28', stroke: '#264653', 'stroke-width': sw(3), fill: 'none' }));
      children.push(h('path', { d: 'M11 33 L9 39 H32 L30 33', stroke: '#264653', 'stroke-width': sw(2.5), fill: 'none' }));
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

export default HelicopterIcon;
