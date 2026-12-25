import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const MailLockIcon = defineComponent({
  name: 'MailLockIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('rect', { x: '6', y: '11', width: '33', height: '25', rx: '4', fill: '#E9C46A' }));
      children.push(h('path', { d: 'M8 14L22 25L36 14', fill: 'none', 'stroke-width': sw(3) }));
      children.push(h('path', { d: 'M29 29V25A5 5 0 0 1 39 25V30', fill: 'none' }));
      children.push(h('rect', { x: '26', y: '27', width: '16', height: '14', rx: '4', fill: '#2A9D8F', 'stroke-width': sw(3) }));
      children.push(h('path', { d: 'M34 33V36', fill: 'none', stroke: '#FAEDCD', 'stroke-width': sw(3) }));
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

export default MailLockIcon;
