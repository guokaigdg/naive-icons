import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ScalpelIcon = defineComponent({
  name: 'ScalpelIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(
        h('g', { transform: 'rotate(-42 24 24)' }, [
          h('path', { d: 'M20 6Q20 2 24 2Q28 2 28 6V23L25 28H20Z', fill: '#264653' }),
          h('path', { d: 'M20 27H25L31 33Q31 44 20 46Z', fill: '#FAEDCD', 'stroke-width': sw(3) }),
          h('path', { d: 'M23 9H25M23 14H25', fill: 'none', stroke: '#FAEDCD', 'stroke-width': sw(2.5) }),
          h('path', { d: 'M24 29L27 33', fill: 'none', stroke: '#2A9D8F', 'stroke-width': sw(3) }),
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

export default ScalpelIcon;
