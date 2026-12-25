import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const AuditIcon = defineComponent({
  name: 'AuditIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('rect', { x: '9', y: '8', width: '27', height: '33', rx: '4', fill: '#FAEDCD' }));
      children.push(h('rect', { x: '15', y: '6', width: '15', height: '8', rx: '3', fill: '#2A9D8F' }));
      children.push(h('path', { d: 'M15 21H26M15 28H21', fill: 'none', 'stroke-width': sw(3) }));
      children.push(h('circle', { cx: '31', cy: '29', r: '9', fill: '#2A9D8F' }));
      children.push(h('path', { d: 'M26 29L30 32L35 26', fill: 'none', stroke: '#FAEDCD', 'stroke-width': sw(3) }));
      children.push(h('path', { d: 'M37 36L41 40', fill: 'none', 'stroke-width': sw(5) }));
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

export default AuditIcon;
