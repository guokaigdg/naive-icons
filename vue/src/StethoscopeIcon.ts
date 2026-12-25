import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const StethoscopeIcon = defineComponent({
  name: 'StethoscopeIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M10 9V17Q10 26 20 26Q30 26 30 17V9M20 26V32Q20 40 29 40Q37 40 37 30', fill: 'none', 'stroke-width': sw(4) }));
      children.push(h('path', { d: 'M10 9H14M26 9H30', fill: 'none', stroke: '#2A9D8F', 'stroke-width': sw(5) }));
      children.push(h('circle', { cx: '36', cy: '26', r: '6', fill: '#E9C46A' }));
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

export default StethoscopeIcon;
