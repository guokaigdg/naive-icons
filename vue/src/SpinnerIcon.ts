import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SpinnerIcon = defineComponent({
  name: 'SpinnerIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M24 7Q39 8 41 23', fill: 'none', stroke: '#264653', 'stroke-width': sw(5.5) }));
      children.push(h('path', { d: 'M40 30Q35 41 23 41', fill: 'none', stroke: '#2A9D8F', 'stroke-width': sw(5.5) }));
      children.push(h('path', { d: 'M16 39Q7 34 7 24', fill: 'none', stroke: '#E9C46A', 'stroke-width': sw(5.5) }));
      children.push(h('circle', { cx: '10', cy: '15', r: '3', fill: '#E76F51', stroke: 'none' }));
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

export default SpinnerIcon;
