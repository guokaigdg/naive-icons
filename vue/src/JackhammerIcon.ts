import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const JackhammerIcon = defineComponent({
  name: 'JackhammerIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M7 11H41M24 34V42', fill: 'none', 'stroke-width': sw(5) }));
      children.push(h('rect', { x: '13', y: '10', width: '22', height: '16', rx: '4', fill: '#2A9D8F' }));
      children.push(h('rect', { x: '18', y: '25', width: '12', height: '9', rx: '2', fill: '#E9C46A' }));
      children.push(h('path', { d: 'M20 17H28', fill: 'none', stroke: '#264653', 'stroke-width': sw(3) }));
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

export default JackhammerIcon;
