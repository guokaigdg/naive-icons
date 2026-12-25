import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ShovelIcon = defineComponent({
  name: 'ShovelIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(
        h('g', { transform: 'rotate(39 24 24)' }, [
          h('path', { d: 'M24 13V31', fill: 'none', stroke: '#8B5E3C', 'stroke-width': sw(6) }),
          h('path', { d: 'M16 6H32Q32 16 24 16Q16 16 16 6Z', fill: '#E76F51' }),
          h('path', { d: 'M20 9H28Q28 13 24 13Q20 13 20 8Z', fill: '#FAEDCD', stroke: 'none' }),
          h('path', { d: 'M13 26H35Q36 39 24 44Q12 39 13 26Z', fill: '#2A9D8F' }),
          h('path', { d: 'M24 28V36', fill: 'none', stroke: '#FAEDCD', 'stroke-width': sw(3) }),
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

export default ShovelIcon;
