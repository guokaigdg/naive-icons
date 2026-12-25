import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const NutBoltIcon = defineComponent({
  name: 'NutBoltIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(
        h('g', { transform: 'rotate(35 24 24)' }, [
          h('path', { d: 'M19 14H29V40H19Z', fill: '#264653' }),
          h('rect', { x: '14', y: '8', width: '20', height: '8', rx: '2', fill: '#E9C46A' }),
          h('path', { d: 'M21 36L27 34M21 22L27 20', fill: 'none', stroke: '#FAEDCD', 'stroke-width': sw(2.5) }),
          h('path', { d: 'M14 25H34L36 30H12Z', fill: '#2A9D8F' }),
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

export default NutBoltIcon;
