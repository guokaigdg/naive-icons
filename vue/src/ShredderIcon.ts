import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ShredderIcon = defineComponent({
  name: 'ShredderIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('rect', { x: '14', y: '8', width: '20', height: '18', rx: '1', fill: '#FAEDCD' }));
      children.push(h('path', { d: 'M19 14H29', fill: 'none', 'stroke-width': sw(3) }));
      children.push(h('rect', { x: '7', y: '19', width: '33', height: '14', rx: '5', fill: '#2A9D8F' }));
      children.push(h('path', { d: 'M12 27H35', fill: 'none', 'stroke-width': sw(3) }));
      children.push(h('path', { d: 'M15 30V39M21 31V42M27 31V39M33 31V41', fill: 'none', stroke: '#8B5E3C', 'stroke-width': sw(4) }));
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

export default ShredderIcon;
