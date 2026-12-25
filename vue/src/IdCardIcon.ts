import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const IdCardIcon = defineComponent({
  name: 'IdCardIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('rect', { x: '6', y: '14', width: '34', height: '25', rx: '5', fill: '#264653' }));
      children.push(h('circle', { cx: '16', cy: '10', r: '5', fill: '#E9C46A' }));
      children.push(h('circle', { cx: '16', cy: '23', r: '4', fill: '#FAEDCD', stroke: 'none' }));
      children.push(h('path', { d: 'M10 33Q16 22 22 33Z', fill: '#FAEDCD', stroke: 'none' }));
      children.push(h('path', { d: 'M26 23H35M26 30H32', fill: 'none', stroke: '#2A9D8F', 'stroke-width': sw(3) }));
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

export default IdCardIcon;
