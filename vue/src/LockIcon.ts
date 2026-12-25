import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const LockIcon = defineComponent({
  name: 'LockIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M15 22V16C15 4 33 4 33 16V22', fill: 'none', 'stroke-width': sw(4) }));
      children.push(h('rect', { x: '9', y: '19', width: '30', height: '22', rx: '5', fill: '#E9C46A' }));
      children.push(h('circle', { cx: '24', cy: '28', r: '4', fill: '#264653', stroke: 'none' }));
      children.push(h('path', { d: 'M24 28V35', fill: 'none', stroke: '#264653', 'stroke-width': sw(4) }));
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

export default LockIcon;
