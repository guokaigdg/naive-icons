import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const PliersIcon = defineComponent({
  name: 'PliersIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(
        h('g', { transform: 'rotate(-33 24 24)' }, [
          h('path', { d: 'M21 8Q13 14 22 20Q33 29 33 40M27 8Q35 14 26 20Q15 29 15 38', fill: 'none', 'stroke-width': sw(5) }),
          h('path', { d: 'M17 30L15 38M31 30L33 40', fill: 'none', stroke: '#2A9D8F', 'stroke-width': sw(7) }),
          h('circle', { cx: '24', cy: '21', r: '5', fill: '#E9C46A', 'stroke-width': sw(3) }),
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

export default PliersIcon;
