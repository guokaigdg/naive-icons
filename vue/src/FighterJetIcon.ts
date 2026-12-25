import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const FighterJetIcon = defineComponent({
  name: 'FighterJetIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(
        h('g', { transform: 'rotate(37 24 24)' }, [
          h('path', { d: 'M24 1Q28 5 28 16L41 29V32L28 27L27 36L32 40V42L24 39L16 42V40L21 36L20 27L7 32V29L20 16Q20 5 24 1Z', fill: '#264653' }),
          h('path', { d: 'M24 11V18', fill: 'none', stroke: '#FAEDCD', 'stroke-width': sw(3) }),
          h('path', { d: 'M24 35V42', fill: 'none', stroke: '#E76F51', 'stroke-width': sw(3) }),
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

export default FighterJetIcon;
