import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const AtmIcon = defineComponent({
  name: 'AtmIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('rect', { x: '7', y: '8', width: '34', height: '29', rx: '5', fill: '#264653' }));
      children.push(h('rect', { x: '11', y: '12', width: '23', height: '6', rx: '1', fill: '#2A9D8F', stroke: 'none' }));
      children.push(h('circle', { cx: '35', cy: '15', r: '3', fill: '#E9C46A', stroke: 'none' }));
      children.push(h('path', { d: 'M14 26H34', fill: 'none', 'stroke-width': sw(5) }));
      children.push(h('path', { d: 'M16 26H32V42H16Z', fill: '#588157' }));
      children.push(h('circle', { cx: '24', cy: '34', r: '4', fill: '#FAEDCD', stroke: 'none' }));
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

export default AtmIcon;
