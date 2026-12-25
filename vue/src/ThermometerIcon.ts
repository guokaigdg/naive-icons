import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ThermometerIcon = defineComponent({
  name: 'ThermometerIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(
        h('g', { transform: 'rotate(18 24 24)' }, [
          h('path', { d: 'M19 29V11Q24 3 29 11V29C41 46 7 46 19 29Z', fill: '#FAEDCD' }),
          h('circle', { cx: '24', cy: '34', r: '5', fill: '#E76F51', stroke: 'none' }),
          h('path', { d: 'M24 18V34', fill: 'none', stroke: '#E76F51', 'stroke-width': sw(5) }),
        ]),
      );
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

export default ThermometerIcon;
