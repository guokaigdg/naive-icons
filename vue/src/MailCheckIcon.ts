import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const MailCheckIcon = defineComponent({
  name: 'MailCheckIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('rect', { x: '7', y: '13', width: '32', height: '26', rx: '5', fill: '#E9C46A' }));
      children.push(h('path', { d: 'M9 16L23 27L38 16', fill: 'none', 'stroke-width': sw(3) }));
      children.push(h('circle', { cx: '34', cy: '15', r: '8', fill: '#2A9D8F', 'stroke-width': sw(2.5) }));
      children.push(h('path', { d: 'M29 15L33 18L39 12', fill: 'none', stroke: '#FFFFFF', 'stroke-width': sw(3) }));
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

export default MailCheckIcon;
