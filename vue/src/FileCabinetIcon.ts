import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const FileCabinetIcon = defineComponent({
  name: 'FileCabinetIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('rect', { x: '10', y: '6', width: '28', height: '36', rx: '3', fill: '#2A9D8F' }));
      children.push(h('path', { d: 'M11 24H37', fill: 'none', 'stroke-width': sw(3) }));
      children.push(h('rect', { x: '18', y: '12', width: '12', height: '7', rx: '2', fill: '#FAEDCD', stroke: 'none' }));
      children.push(h('rect', { x: '18', y: '29', width: '12', height: '7', rx: '2', fill: '#FAEDCD', stroke: 'none' }));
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

export default FileCabinetIcon;
