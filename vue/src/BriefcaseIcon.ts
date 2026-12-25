import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const BriefcaseIcon = defineComponent({
  name: 'BriefcaseIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M17 15V9H31V15', fill: 'none', 'stroke-width': sw(4) }));
      children.push(h('rect', { x: '7', y: '14', width: '33', height: '25', rx: '5', fill: '#8B5E3C' }));
      children.push(h('path', { d: 'M8 22Q24 29 39 22', fill: 'none', stroke: '#FAEDCD', 'stroke-width': sw(3) }));
      children.push(h('rect', { x: '21', y: '24', width: '7', height: '6', rx: '2', fill: '#E9C46A', stroke: 'none' }));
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

export default BriefcaseIcon;
