import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const PenHolderIcon = defineComponent({
  name: 'PenHolderIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M12 10L18 27', fill: 'none', stroke: '#E9C46A', 'stroke-width': sw(6) }));
      children.push(h('path', { d: 'M23 7V26', fill: 'none', stroke: '#2A9D8F', 'stroke-width': sw(6) }));
      children.push(h('path', { d: 'M37 12L30 27', fill: 'none', stroke: '#E76F51', 'stroke-width': sw(6) }));
      children.push(h('path', { d: 'M9 21H39L35 41H13Z', fill: '#FAEDCD' }));
      children.push(h('circle', { cx: '24', cy: '31', r: '5', fill: '#264653', stroke: 'none' }));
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

export default PenHolderIcon;
