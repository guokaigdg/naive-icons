import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const AcornIcon = defineComponent({
  name: 'AcornIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(
        h('g', { transform: 'rotate(26 24 24)' }, [
          h('path', { d: 'M11 20C11 29 13 35 20 38Q23 39 24 42Q25 39 29 38C35 35 37 28 37 20Z', fill: '#E9C46A' }),
          h('path', { d: 'M9 21C7 15 15 10 24 10C34 10 40 15 39 21C38 25 30 21 24 21Q18 21 13 23Q10 24 9 21Z', fill: '#8B5E3C' }),
          h('path', { d: 'M24 10Q24 6 28 5', fill: 'none', 'stroke-width': sw(3.5) }),
          h('path', { d: 'M17 27Q17 31 20 33', fill: 'none', stroke: '#FAEDCD', 'stroke-width': sw(3.2) }),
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

export default AcornIcon;
