import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const CloverIcon = defineComponent({
  name: 'CloverIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(
        h('g', { transform: 'rotate(-7 24 24)' }, [
          h('path', { d: 'M24 26Q24 38 33 42', fill: 'none', stroke: '#588157', 'stroke-width': sw(4) }),
          h('path', { d: 'M13 11C13 3 26 6 24 18C22 6 35 3 35 11C44 11 40 24 28 22C40 20 44 33 35 33C35 42 22 38 24 26C26 38 13 42 13 33C4 33 8 20 20 22C8 24 4 11 13 11Z', fill: '#588157' }),
          h('circle', { cx: '24', cy: '22', r: '3.5', fill: '#E9C46A', stroke: 'none' }),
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

export default CloverIcon;
