import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const DumplingIcon = defineComponent({
  name: 'DumplingIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(
        h('g', { transform: 'rotate(-24 24 24)' }, [
          h('path', { d: 'M6 29Q6 18 12 18Q13 12 20 13Q24 8 29 13Q36 12 37 19Q43 22 42 29Q25 42 6 29Z', fill: '#FAEDCD' }),
          h('path', { d: 'M8 29Q23 13 40 29M13 18L17 23M23 14L24 20M34 17L31 22', fill: 'none', stroke: '#8B5E3C', 'stroke-width': sw(2.7) }),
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

export default DumplingIcon;
