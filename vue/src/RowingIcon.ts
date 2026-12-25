import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const RowingIcon = defineComponent({
  name: 'RowingIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M6 19Q24 22 42 19L36 30Q34 33 30 33H17Q14 33 12 30Z', fill: '#E76F51' }));
      children.push(h('path', { d: 'M34 7L19 25', fill: 'none', 'stroke-width': sw(4) }));
      children.push(h('path', { d: 'M20 21L24 25L17 34Q14 38 9 32Q7 30 11 27Z', fill: '#E9C46A', 'stroke-width': sw(3) }));
      children.push(h('path', { d: 'M7 40Q11 37 16 40T26 40T36 40L41 39', fill: 'none', stroke: '#2A9D8F', 'stroke-width': sw(3) }));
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

export default RowingIcon;
