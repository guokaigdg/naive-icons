import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const WheelchairIcon = defineComponent({
  name: 'WheelchairIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('circle', { cx: '30', cy: '30', r: '8.5', fill: '#264653' }));
      children.push(h('circle', { cx: '30', cy: '30', r: '2.6', fill: '#FAEDCD', stroke: 'none' }));
      children.push(h('path', { d: 'M30 23.5v3.5M25 30h3.5M30 35.5v3', stroke: '#FAEDCD', 'stroke-width': sw(2) }));
      children.push(h('path', { d: 'M16 10v13h12', stroke: '#2A9D8F', 'stroke-width': sw(4.2) }));
      children.push(h('path', { d: 'M16 23v12', stroke: '#2A9D8F', 'stroke-width': sw(3.4) }));
      children.push(h('circle', { cx: '16', cy: '38', r: '3.4', fill: '#264653' }));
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

export default WheelchairIcon;
