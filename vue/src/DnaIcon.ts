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
      children.push(h('path', { d: 'M6 15 C16 15 16 33 26 33 C36 33 36 15 42 15', stroke: '#2A9D8F', 'stroke-width': sw(3.5), fill: 'none' }));
      children.push(h('path', { d: 'M6 33 C16 33 16 15 26 15 C36 15 36 33 42 33', stroke: '#E76F51', 'stroke-width': sw(3.5), fill: 'none' }));
      children.push(h('path', { d: 'M12 18 V30 M18 21 V27 M30 21 V27 M36 18 V30', stroke: '#264653', 'stroke-width': sw(2.5), fill: 'none' }));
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
