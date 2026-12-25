import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const BreadIcon = defineComponent({
  name: 'BreadIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(
        h('g', { transform: 'rotate(-43 24 24)' }, [
          h('path', { d: 'M4 24Q4 14 24 14Q44 14 44 24Q44 34 24 34Q4 34 4 24Z', fill: '#E9C46A' }),
          h('path', { d: 'M12 19Q16 21 17 25M21 17.5Q25 19 27 23M31 18Q35 20 36 23', fill: 'none', stroke: '#8B5E3C', 'stroke-width': sw(3) }),
          h('path', { d: 'M13 28Q17 30 22 30', fill: 'none', stroke: '#FAEDCD', 'stroke-width': sw(2.6) }),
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

export default BreadIcon;
