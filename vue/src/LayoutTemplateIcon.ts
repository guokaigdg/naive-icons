import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const LayoutTemplateIcon = defineComponent({
  name: 'LayoutTemplateIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('rect', { x: '6', y: '8', width: '36', height: '32', rx: '5', fill: '#FAEDCD' }));
      children.push(h('rect', { x: '8', y: '10', width: '32', height: '8', rx: '2', fill: '#2A9D8F', stroke: 'none' }));
      children.push(h('rect', { x: '11', y: '20', width: '10', height: '16', rx: '3', fill: '#E9C46A' }));
      children.push(h('path', { d: 'M25 24H35M25 32H32', fill: 'none', 'stroke-width': sw(3) }));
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

export default LayoutTemplateIcon;
