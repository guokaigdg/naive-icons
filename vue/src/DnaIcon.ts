import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const DnaIcon = defineComponent({
  name: 'DnaIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(
        h('g', { transform: 'rotate(41 24 24)' }, [
          h('path', { d: 'M16 8H32M16 23H32M18 28H30M19 39H29', fill: 'none', 'stroke-width': sw(2.6) }),
          h('path', { d: 'M14 8C14 15 34 15 34 24C34 32 14 33 14 40', fill: 'none', stroke: '#2A9D8F', 'stroke-width': sw(4.2) }),
          h('path', { d: 'M34 8C34 15 14 15 14 24C14 32 34 33 34 40', fill: 'none', stroke: '#E76F51', 'stroke-width': sw(4.2) }),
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

export default DnaIcon;
