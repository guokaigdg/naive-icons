import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const LabelMakerIcon = defineComponent({
  name: 'LabelMakerIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M6 13Q6 9 12 9H25Q32 10 31 16L29 25H24L26 39H12L11 26Q6 25 6 20Z', fill: '#E9C46A' }));
      children.push(h('path', { d: 'M28 14H41Q38 23 42 28H31Q27 26 28 14Z', fill: '#FAEDCD', 'stroke-width': sw(2.7) }));
      children.push(h('rect', { x: '11', y: '14', width: '11', height: '7', rx: '2', fill: '#264653', 'stroke-width': sw(2.4) }));
      children.push(h('path', { d: 'M32 19H36M33 23H36M16 30H20', fill: 'none', 'stroke-width': sw(2.4) }));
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

export default LabelMakerIcon;
